import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { CookieOptions, NextFunction, Request, Response } from 'express';

export const PLAYER_COOKIE_NAME = 'ls12_player';
export const ADMIN_COOKIE_NAME = 'ls12_admin';

export interface PlayerTokenPayload {
  role: 'player';
  playerId: string;
  iat: number;
}

export interface AdminTokenPayload {
  role: 'admin';
  iat: number;
  exp: number;
}

export function loadOrCreateSessionSecret(dataDir: string): string {
  const fromEnv = process.env.SESSION_SECRET?.trim();
  if (fromEnv && fromEnv.length >= 16) {
    return fromEnv;
  }
  const secretPath = path.join(dataDir, '.session-secret');
  fs.mkdirSync(dataDir, { recursive: true });
  if (fs.existsSync(secretPath)) {
    const existing = fs.readFileSync(secretPath, 'utf8').trim();
    if (existing.length >= 32) {
      return existing;
    }
  }
  const generated = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(secretPath, generated, { encoding: 'utf8', mode: 0o600 });
  return generated;
}

export function hashSecret(value: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(value, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifySecret(value: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = crypto.scryptSync(value, salt, expected.length);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function signToken(payload: PlayerTokenPayload | AdminTokenPayload, secret: string): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyToken<T extends PlayerTokenPayload | AdminTokenPayload>(
  token: unknown,
  secret: string,
): T | null {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as T;
  } catch {
    return null;
  }
}

export function buildCookieOptions(maxAgeMs: number): CookieOptions {
  const isSecure =
    process.env.COOKIE_SECURE === 'true' ||
    (process.env.NODE_ENV === 'production' && process.env.COOKIE_SECURE !== 'false');
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecure,
    path: '/',
    maxAge: maxAgeMs,
  };
}

export function readPlayerIdFromRequest(req: Request, secret: string): string | null {
  const payload = verifyToken<PlayerTokenPayload>(req.cookies?.[PLAYER_COOKIE_NAME], secret);
  if (!payload || payload.role !== 'player' || typeof payload.playerId !== 'string') {
    return null;
  }
  return payload.playerId;
}

export function isAdminRequest(req: Request, secret: string): boolean {
  const payload = verifyToken<AdminTokenPayload>(req.cookies?.[ADMIN_COOKIE_NAME], secret);
  if (!payload || payload.role !== 'admin') return false;
  return typeof payload.exp === 'number' && payload.exp > Date.now();
}

export function createRequireAdmin(secret: string) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!isAdminRequest(req, secret)) {
      res.status(401).json({ error: 'Bạn cần đăng nhập quản trị để thực hiện thao tác này.' });
      return;
    }
    next();
  };
}
