import { NextResponse } from "next/server";

import { queryCreatorInfo } from "@/lib/tiktok/client";
import { getStoredTokens, getValidAccessToken } from "@/lib/tiktok/token-store";

export async function GET() {
  const accessToken = getValidAccessToken();
  const tokens = getStoredTokens();

  if (!accessToken && !tokens) {
    const mock = await queryCreatorInfo("mock-token");
    return NextResponse.json({
      ...mock,
      mode: "mock",
      message: "No TikTok account connected. Returning mock creator info.",
    });
  }

  const token = accessToken ?? tokens!.accessToken;

  try {
    const result = await queryCreatorInfo(token);
    return NextResponse.json({ ...result, mode: "live" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
