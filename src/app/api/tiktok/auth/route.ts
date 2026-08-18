import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import {
  buildAuthorizationUrl,
  generateCodeChallenge,
  generateCodeVerifier,
  generateState,
  getTikTokConfig,
} from "@/lib/tiktok/oauth";

export async function GET() {
  const { isConfigured } = getTikTokConfig();

  if (!isConfigured) {
    return NextResponse.json(
      {
        error: "TikTok OAuth is not configured",
        message: "Set TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET, and TIKTOK_REDIRECT_URI in your .env file.",
        docs: "/docs/tiktok-integration.md",
      },
      { status: 503 },
    );
  }

  const state = generateState();
  const codeVerifier = generateCodeVerifier();
  const codeChallenge = generateCodeChallenge(codeVerifier);

  const cookieStore = await cookies();
  cookieStore.set("tiktok_oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });
  cookieStore.set("tiktok_code_verifier", codeVerifier, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });

  const authUrl = buildAuthorizationUrl(state, codeChallenge);
  return NextResponse.redirect(authUrl);
}
