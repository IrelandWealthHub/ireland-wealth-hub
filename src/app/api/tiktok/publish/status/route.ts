import { NextRequest, NextResponse } from "next/server";

import { queryPublishStatus } from "@/lib/tiktok/client";
import { getStoredTokens, getValidAccessToken } from "@/lib/tiktok/token-store";

export async function GET(request: NextRequest) {
  const publishId = request.nextUrl.searchParams.get("publishId");

  if (!publishId) {
    return NextResponse.json({ error: "publishId query parameter is required" }, { status: 400 });
  }

  const accessToken = getValidAccessToken() ?? getStoredTokens()?.accessToken ?? "mock-token";

  try {
    const result = await queryPublishStatus(accessToken, publishId);
    return NextResponse.json({
      ...result,
      mode: accessToken === "mock-token" ? "mock" : "live",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
