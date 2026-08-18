import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

import type { StoredTokens, TikTokTokenResponse } from "@/lib/tiktok/types";

const DATA_DIR = join(process.cwd(), ".data");
const TOKEN_FILE = join(DATA_DIR, "tokens.json");

function getEncryptionKey(): Buffer {
  const key = process.env.TOKEN_ENCRYPTION_KEY;
  if (!key) {
    return createHash("sha256").update("dev-only-key").digest();
  }
  return createHash("sha256").update(key).digest();
}

function encrypt(text: string): string {
  const iv = randomBytes(16);
  const cipher = createCipheriv("aes-256-cbc", getEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return `${iv.toString("hex")}:${encrypted.toString("hex")}`;
}

function decrypt(payload: string): string {
  const [ivHex, encryptedHex] = payload.split(":");
  const decipher = createDecipheriv(
    "aes-256-cbc",
    getEncryptionKey(),
    Buffer.from(ivHex, "hex"),
  );
  return Buffer.concat([
    decipher.update(Buffer.from(encryptedHex, "hex")),
    decipher.final(),
  ]).toString("utf8");
}

function ensureDataDir(): void {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

interface EncryptedStore {
  tokens: Record<string, { encryptedRefreshToken: string; data: Omit<StoredTokens, "refreshToken"> }>;
}

function readStore(): EncryptedStore {
  ensureDataDir();
  if (!existsSync(TOKEN_FILE)) {
    return { tokens: {} };
  }
  return JSON.parse(readFileSync(TOKEN_FILE, "utf8")) as EncryptedStore;
}

function writeStore(store: EncryptedStore): void {
  ensureDataDir();
  writeFileSync(TOKEN_FILE, JSON.stringify(store, null, 2), "utf8");
}

export function saveTokens(tokenResponse: TikTokTokenResponse): StoredTokens {
  const now = Date.now();
  const stored: StoredTokens = {
    openId: tokenResponse.open_id,
    accessToken: tokenResponse.access_token,
    refreshToken: tokenResponse.refresh_token,
    accessTokenExpiresAt: now + tokenResponse.expires_in * 1000,
    refreshTokenExpiresAt: now + tokenResponse.refresh_expires_in * 1000,
    scope: tokenResponse.scope,
    updatedAt: new Date().toISOString(),
  };

  const store = readStore();
  store.tokens[stored.openId] = {
    encryptedRefreshToken: encrypt(stored.refreshToken),
    data: {
      openId: stored.openId,
      accessToken: stored.accessToken,
      accessTokenExpiresAt: stored.accessTokenExpiresAt,
      refreshTokenExpiresAt: stored.refreshTokenExpiresAt,
      scope: stored.scope,
      updatedAt: stored.updatedAt,
    },
  };
  writeStore(store);
  return stored;
}

export function updateAccessToken(openId: string, tokenResponse: TikTokTokenResponse): StoredTokens | null {
  const store = readStore();
  const entry = store.tokens[openId];
  if (!entry) return null;

  const now = Date.now();
  const stored: StoredTokens = {
    openId,
    accessToken: tokenResponse.access_token,
    refreshToken: tokenResponse.refresh_token,
    accessTokenExpiresAt: now + tokenResponse.expires_in * 1000,
    refreshTokenExpiresAt: now + tokenResponse.refresh_expires_in * 1000,
    scope: tokenResponse.scope,
    updatedAt: new Date().toISOString(),
  };

  store.tokens[openId] = {
    encryptedRefreshToken: encrypt(stored.refreshToken),
    data: {
      openId: stored.openId,
      accessToken: stored.accessToken,
      accessTokenExpiresAt: stored.accessTokenExpiresAt,
      refreshTokenExpiresAt: stored.refreshTokenExpiresAt,
      scope: stored.scope,
      updatedAt: stored.updatedAt,
    },
  };
  writeStore(store);
  return stored;
}

export function getStoredTokens(openId?: string): StoredTokens | null {
  const store = readStore();
  const entries = Object.values(store.tokens);

  if (entries.length === 0) return null;

  const entry = openId ? store.tokens[openId] : entries[0];
  if (!entry) return null;

  return {
    ...entry.data,
    refreshToken: decrypt(entry.encryptedRefreshToken),
  };
}

export function getValidAccessToken(openId?: string): string | null {
  const tokens = getStoredTokens(openId);
  if (!tokens) return null;

  if (Date.now() < tokens.accessTokenExpiresAt - 60_000) {
    return tokens.accessToken;
  }

  return null;
}
