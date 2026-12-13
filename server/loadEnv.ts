import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Loads `.env` first and overlays `.env.local` (if present) without overriding
 * variables already injected by the hosting platform (e.g., Render / CI / shell).
 */
export function loadAppEnv(cwd = process.cwd()): void {
  const envLocalPath = path.resolve(cwd, '.env.local');
  const envPath = path.resolve(cwd, '.env');

  // Load `.env.local` first (without override) so it takes precedence over `.env`
  // while still letting explicit process.env values win.
  if (fs.existsSync(envLocalPath)) {
    dotenv.config({ path: envLocalPath, override: false });
  }
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath, override: false });
  }
}

export function describePgConnectionSafe(rawUrl: string): {
  host: string;
  database: string;
  pooled: boolean;
} {
  try {
    const parsed = new URL(rawUrl);
    return {
      host: parsed.hostname,
      database: parsed.pathname.replace(/^\//, '') || '(default)',
      pooled: parsed.hostname.includes('-pooler'),
    };
  } catch {
    return { host: '(invalid-url)', database: '(unknown)', pooled: false };
  }
}
