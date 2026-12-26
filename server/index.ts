import { loadAppEnv } from './loadEnv.js';
loadAppEnv();
import { createApp } from './app.js';

const port = Number.parseInt(process.env.PORT ?? '3000', 10) || 3000;
const defaultHost =
  process.env.NODE_ENV === 'production' || Boolean(process.env.PORT) ? '0.0.0.0' : '127.0.0.1';
const host = process.env.HOST ?? defaultHost;

const SHUTDOWN_TIMEOUT_MS = 5_000;

async function start() {
  const { app, store, ready } = createApp();
  let shuttingDown = false;
  let storeClosePromise: Promise<void> | null = null;

  function closeStoreOnce(): Promise<void> {
    if (!storeClosePromise) {
      storeClosePromise = Promise.resolve()
        .then(() => store.close())
        .catch((err) => {
          console.error('Error closing store:', err);
        });
    }
    return storeClosePromise;
  }

  const server = app.listen(port, host, () => {
    if (shuttingDown) return;
    console.log(
      `THAI PHIEN QUIZ HUB listening at http://${host}:${port} (db: ${store.driver}, initializing...)`,
    );
  });
  server.keepAliveTimeout = 120_000;
  server.headersTimeout = 125_000;

  function shutdown(exitCode = 0) {
    if (shuttingDown) return;
    shuttingDown = true;
    process.exitCode = exitCode;

    const forceTimer = setTimeout(() => {
      server.closeAllConnections?.();
      void closeStoreOnce();
      process.exit(exitCode);
    }, SHUTDOWN_TIMEOUT_MS);
    forceTimer.unref();

    server.close(() => {
      void closeStoreOnce().finally(() => {
        clearTimeout(forceTimer);
        process.exit(exitCode);
      });
    });

    if (exitCode !== 0) {
      server.closeAllConnections?.();
    } else {
      server.closeIdleConnections?.();
    }
  }

  server.on('error', (err) => {
    console.error('HTTP server listen error:', err);
    shutdown(1);
  });

  process.on('SIGINT', () => shutdown(0));
  process.on('SIGTERM', () => shutdown(0));

  try {
    await ready;
    if (shuttingDown) return;
    console.log(
      `THAI PHIEN QUIZ HUB running at http://${host}:${port} (db: ${store.driver})`,
    );
  } catch (err) {
    if (shuttingDown) return;
    console.error('Failed to start THAI PHIEN QUIZ HUB:', err);
    shutdown(1);
  }
}

start().catch((err) => {
  console.error('Failed to start THAI PHIEN QUIZ HUB:', err);
  process.exit(1);
});
