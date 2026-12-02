// Yandex Cloud Function — EnglishSpace WebSocket Room Relay (0 RUB Always Free Tier)
// Env vars required: YDB_ENDPOINT, YDB_DATABASE
const { Driver, getCredentialsFromEnv, TypedValues } = require('ydb-sdk');

let driverPromise = null;
async function getDriver() {
  if (!driverPromise) {
    const endpoint = process.env.YDB_ENDPOINT;
    const database = process.env.YDB_DATABASE;
    const authService = getCredentialsFromEnv();
    const driver = new Driver({ endpoint, database, authService });
    driverPromise = driver.ready(5000).then(() => driver);
  }
  return driverPromise;
}

async function sendToConnection(connectionId, text, iamToken) {
  const url = `https://apigateway-connections.api.cloud.yandex.net/apigateways/websocket/v1/connections/${encodeURIComponent(connectionId)}:send`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${iamToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      data: Buffer.from(text, 'utf8').toString('base64'),
      type: 'TEXT'
    })
  });
  return res.status;
}

module.exports.handler = async function (event, context) {
  const reqCtx = event.requestContext || {};
  const eventType = reqCtx.eventType || (event.headers && event.headers['X-Yc-Apigateway-Websocket-Event-Type']) || '';
  const connectionId = reqCtx.connectionId || (event.headers && event.headers['X-Yc-Apigateway-Websocket-Connection-Id']) || '';
  const room = (event.queryStringParameters && event.queryStringParameters.room) || 'default';
  const iamToken = context && context.token && context.token.access_token;

  const driver = await getDriver();

  if (eventType === 'CONNECT') {
    await driver.tableClient.withSession(async (session) => {
      await session.executeQuery(
        `DECLARE $cid AS Utf8; DECLARE $room AS Utf8; DECLARE $ts AS Uint64;
         UPSERT INTO ws_connections (connection_id, room, updated_at) VALUES ($cid, $room, $ts);`,
        {
          '$cid': TypedValues.utf8(connectionId),
          '$room': TypedValues.utf8(room),
          '$ts': TypedValues.uint64(Date.now())
        }
      );
    });
    return { statusCode: 200, body: 'connected' };
  }

  if (eventType === 'DISCONNECT') {
    await driver.tableClient.withSession(async (session) => {
      await session.executeQuery(
        `DECLARE $cid AS Utf8; DELETE FROM ws_connections WHERE connection_id = $cid;`,
        { '$cid': TypedValues.utf8(connectionId) }
      );
    });
    return { statusCode: 200, body: 'disconnected' };
  }

  const payload = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '');
  if (!payload || !iamToken) return { statusCode: 200, body: 'ok' };

  let targetRoom = room;
  let peers = [];
  await driver.tableClient.withSession(async (session) => {
    const r1 = await session.executeQuery(
      `DECLARE $cid AS Utf8; SELECT room FROM ws_connections WHERE connection_id = $cid;`,
      { '$cid': TypedValues.utf8(connectionId) }
    );
    const rows1 = r1.resultSets[0] && r1.resultSets[0].rows || [];
    if (rows1.length && rows1[0].items[0].textValue) {
      targetRoom = rows1[0].items[0].textValue;
    }
    const r2 = await session.executeQuery(
      `DECLARE $room AS Utf8; SELECT connection_id FROM ws_connections WHERE room = $room;`,
      { '$room': TypedValues.utf8(targetRoom) }
    );
    const rows2 = r2.resultSets[0] && r2.resultSets[0].rows || [];
    peers = rows2.map(r => r.items[0].textValue).filter(cid => cid && cid !== connectionId);
  });

  const stale = [];
  await Promise.all(peers.map(async (cid) => {
    try {
      const status = await sendToConnection(cid, payload, iamToken);
      if (status === 410 || status === 404) stale.push(cid);
    } catch (e) {}
  }));

  if (stale.length) {
    await driver.tableClient.withSession(async (session) => {
      for (const cid of stale) {
        await session.executeQuery(
          `DECLARE $cid AS Utf8; DELETE FROM ws_connections WHERE connection_id = $cid;`,
          { '$cid': TypedValues.utf8(cid) }
        );
      }
    });
  }

  return { statusCode: 200, body: 'ok' };
};
