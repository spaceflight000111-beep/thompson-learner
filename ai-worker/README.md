# Подключение ИИ-тренера

Сайт остаётся на GitHub Pages, а ИИ работает в отдельном Cloudflare Worker. Ключ OpenAI хранится только как секрет Worker и никогда не добавляется в HTML или JavaScript сайта.

## Что потребуется

- Аккаунт Cloudflare с доступом к Workers
- API-ключ OpenAI с включённым биллингом
- Node.js и npm на компьютере

## Настройка

1. Откройте терминал в папке `language-practice/ai-worker`.
2. Установите Wrangler и войдите в свой аккаунт Cloudflare:

   ```sh
   npm install --global wrangler
   wrangler login
   ```

3. Сохраните API-ключ как серверный секрет. Не вставляйте ключ в код сайта, GitHub или этот чат:

   ```sh
   wrangler secret put OPENAI_API_KEY
   ```

4. Опубликуйте Worker:

   ```sh
   wrangler deploy
   ```

   Wrangler покажет URL Worker вида `https://thompson-learner-ai.<ваш-аккаунт>.workers.dev`.

5. Откройте `ai-config.js` в корне сайта и укажите полученный публичный URL:

   ```js
   window.THOMPSON_AI_API_URL = "https://thompson-learner-ai.<ваш-аккаунт>.workers.dev";
   ```

6. Опубликуйте обновлённые файлы сайта в `gh-pages`. После настройки кнопка диалога начнёт обращаться к ИИ.

Worker разрешает запросы только с опубликованного сайта и ограничивает каждый IP десятью сообщениями в минуту. Название модели задаётся переменной `AI_MODEL` в `wrangler.toml`; ключ API хранится отдельно от репозитория. API OpenAI может тарифицировать запросы — проверьте цены и установите лимиты расходов в своём аккаунте.

## Проверка

Из этой папки выполните:

```sh
npm test
```

Для локального тестирования можно временно поменять `ALLOWED_ORIGIN` в `wrangler.toml` на адрес локального сервера. Не ослабляйте проверку Origin при публикации.
