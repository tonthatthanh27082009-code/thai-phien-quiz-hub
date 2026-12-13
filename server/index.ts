import { loadAppEnv } from './loadEnv.js';
loadAppEnv();
import { createApp } from './app.js';

const port = Number.parseInt(process.env.PORT ?? '3000', 10) || 3000;
const defaultHost =
  process.env.NODE_ENV === 'production' || Boolean(process.env.PORT) ? '0.0.0.0' : '127.0.0.1';
const host = process.env.HOST ?? defaultHost;

async function start() {
  const { app, store, ready } = createApp();
  await ready;

  const server = app.listen(port, host, () => {
    console.log(
      `THAI PHIEN QUIZ HUB running at http://${host}:${port} (db: ${store.driver})`,
    );
  });

  function shutdown() {
    server.close(() => {
      Promise.resolve(store.close())
        .catch((err) => console.error('Error closing store:', err))
        .finally(() => process.exit(0));
    });
  }

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((err) => {
  console.error('Failed to start THAI PHIEN QUIZ HUB:', err);
  process.exit(1);
});
