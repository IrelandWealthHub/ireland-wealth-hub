import { NextResponse } from "next/server";

import { refreshAccessToken } from "@/lib/tiktok/oauth";
import { getStoredTokens, updateAccessToken } from "@/lib/tiktok/token-store";
import type { TikTokTokenResponse } from "@/lib/tiktok/types";

export async function POST() {
  const tokens = getStoredTokens();

  if (!tokens) {
    return NextResponse.json(
      { error: "No stored tokens. Connect your TikTok account first via /api/tiktok/auth" },
      { status: 404 },
    );
  }

  try {
    const response = await refreshAccessToken(tokens.refreshToken);
    const body = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: "Token refresh failed", details: body },
        { status: response.status },
      );
    }

    const tokenData = body as TikTokTokenResponse;
    const updated = updateAccessToken(tokens.openId, tokenData);

    return NextResponse.json({
      success: true,
      expiresAt: updated?.accessTokenExpiresAt,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
