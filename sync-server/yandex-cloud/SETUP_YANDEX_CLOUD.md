# Бесплатный российский сервер синхронизации (Yandex Cloud, 0 ₽ навсегда)

Сервер работает на дата-центрах Яндекса в РФ по порту 443 (`wss://...apigw.yandexcloud.net/ws`) — проходит через любые мобильные операторы (МТС, МегаФон, Билайн, Tele2) и домашние Wi-Fi по всей России без VPN.
В пределах бесплатного лимита Yandex Cloud Serverless (100 000 запросов API Gateway и 1 000 000 вызовов функций в месяц) стоимость — **0 ₽/мес**. Встроенная видеосвязь платформы остаётся без изменений.

## Шаг 1. Сервисный аккаунт
1. Откройте https://console.yandex.cloud → **Сервисные аккаунты** → **Создать сервисный аккаунт** (`englishspace-sync`).
2. Назначьте ему 3 роли: `functions.functionInvoker`, `ydb.editor`, `apigateway.websocketBroadcaster`.
3. Скопируйте **ID сервисного аккаунта**.

## Шаг 2. База YDB Serverless (бесплатная)
1. Выберите **Managed Service for YDB** → **Создать базу данных** → тип **Serverless** (`englishspace-db`).
2. Откройте базу → **Навигация** → **SQL-запрос** → выполните:
   ```sql
   CREATE TABLE ws_connections (
     connection_id Utf8,
     room Utf8,
     updated_at Uint64,
     PRIMARY KEY (connection_id),
     INDEX idx_room GLOBAL ON (room)
   );
   ```
3. Скопируйте **Эндпоинт** (`YDB_ENDPOINT`) и **Путь базы** (`YDB_DATABASE`).

## Шаг 3. Функция Cloud Functions
1. Откройте **Cloud Functions** → **Создать функцию** (`englishspace-ws`) → среда **Node.js 20**.
2. Загрузите/вставьте файлы `index.js` и `package.json` из этой папки.
3. Точка входа: `index.handler`. Сервисный аккаунт: `englishspace-sync`.
4. В **Переменные окружения** добавьте `YDB_ENDPOINT` и `YDB_DATABASE` из Шага 2.
5. Нажмите **Создать версию** и скопируйте **ID функции**.

## Шаг 4. API Gateway (получение адреса `wss://...`)
1. Откройте **API Gateway** → **Создать API-шлюз** (`englishspace-gw`).
2. Вставьте содержимое `apigw.yaml`, заменив `ЗАМЕНИТЕ_НА_ID_ФУНКЦИИ` и `ЗАМЕНИТЕ_НА_ID_СЕРВИСНОГО_АККАУНТА`.
3. Нажмите **Создать** → скопируйте служебный домен шлюза (вида `d5dxxxxxx.apigw.yandexcloud.net`).
4. Ваш готовый адрес синхронизации: `wss://d5dxxxxxx.apigw.yandexcloud.net/ws`.

## Шаг 5. Подключение к платформе EnglishSpace
1. Откройте платформу → нажмите значок настроек у окна видео (**Диагностика связи**).
2. Вставьте `wss://d5dxxxxxx.apigw.yandexcloud.net/ws` в поле **Российский сервер синхронизации** и нажмите **Применить**.
3. Нажмите кнопку **Ссылка** в шапке урока и отправьте новую ссылку ученику — адрес вашего российского сервера автоматически зашьётся внутрь ссылки! (Либо один раз впишите его в `DEFAULT_SYNC_WS_URL` в `index.html` на GitHub.)
