# Быстрый запуск на бесплатном VPS в РФ (Рег.облако Free Tier — 3 мес. бесплатно, или любой VPS РФ)

1. Загрузите файлы этой папки на VPS (Ubuntu 22.04/24.04) и выполните:
   ```bash
   sudo apt update && sudo apt install -y nodejs npm caddy
   npm install
   nohup node server.js > sync.log 2>&1 &
   ```
2. Укажите ваш домен (или бесплатный адрес `IP-с-дефисами.sslip.io`, например `1-2-3-4.sslip.io`) в `Caddyfile`, скопируйте в `/etc/caddy/Caddyfile` и перезапустите Caddy:
   ```bash
   sudo cp Caddyfile /etc/caddy/Caddyfile && sudo systemctl reload caddy
   ```
3. Вставьте `wss://ваш-домен/ws` в **Диагностика связи → Российский сервер синхронизации** в EnglishSpace.
