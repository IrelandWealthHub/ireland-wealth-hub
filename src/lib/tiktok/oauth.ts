import { createHash, randomBytes } from "crypto";

import { TIKTOK_SCOPES } from "@/lib/tiktok/types";

const AUTH_URL = "https://www.tiktok.com/v2/auth/authorize/";
const TOKEN_URL = "https://open.tiktokapis.com/v2/oauth/token/";

export function generateState(): string {
  return randomBytes(16).toString("hex");
}

export function generateCodeVerifier(): string {
  return randomBytes(32).toString("base64url");
}

export function generateCodeChallenge(verifier: string): string {
  return createHash("sha256").update(verifier).digest("base64url");
}

export function getTikTokConfig() {
  const clientKey = process.env.TIKTOK_CLIENT_KEY;
  const clientSecret = process.env.TIKTOK_CLIENT_SECRET;
  const redirectUri = process.env.TIKTOK_REDIRECT_URI;

  return {
    clientKey,
    clientSecret,
    redirectUri,
    isConfigured: Boolean(clientKey && clientSecret && redirectUri),
  };
}

export function buildAuthorizationUrl(state: string, codeChallenge: string): string {
  const { clientKey, redirectUri } = getTikTokConfig();

  if (!clientKey || !redirectUri) {
    throw new Error("TikTok OAuth is not configured. Set TIKTOK_CLIENT_KEY and TIKTOK_REDIRECT_URI.");
  }

  const params = new URLSearchParams({
    client_key: clientKey,
    scope: TIKTOK_SCOPES.join(","),
    response_type: "code",
    redirect_uri: redirectUri,
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  });

  return `${AUTH_URL}?${params.toString()}`;
}

export async function exchangeCodeForTokens(
  code: string,
  codeVerifier: string,
): Promise<Response> {
  const { clientKey, clientSecret, redirectUri } = getTikTokConfig();

  if (!clientKey || !clientSecret || !redirectUri) {
    throw new Error("TikTok OAuth is not configured.");
  }

  return fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: clientKey,
      client_secret: clientSecret,
      code,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
      code_verifier: codeVerifier,
    }),
  });
}

export async function refreshAccessToken(refreshToken: string): Promise<Response> {
  const { clientKey, clientSecret } = getTikTokConfig();

  if (!clientKey || !clientSecret) {
    throw new Error("TikTok OAuth is not configured.");
  }

  return fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: clientKey,
      client_secret: clientSecret,
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
  });
}
