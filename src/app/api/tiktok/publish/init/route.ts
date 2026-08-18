import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { initVideoPublish } from "@/lib/tiktok/client";
import { getStoredTokens, getValidAccessToken } from "@/lib/tiktok/token-store";

const initSchema = z.object({
  videoUrl: z.string().url(),
  caption: z.string().min(1).max(2200),
  privacyLevel: z.string().default("SELF_ONLY"),
  brandContentToggle: z.boolean().default(false),
  brandOrganicToggle: z.boolean().default(false),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = initSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request", details: parsed.error.flatten() }, { status: 400 });
  }

  const { videoUrl, caption, privacyLevel, brandContentToggle, brandOrganicToggle } = parsed.data;
  const accessToken = getValidAccessToken() ?? getStoredTokens()?.accessToken ?? "mock-token";

  try {
    const result = await initVideoPublish(accessToken, {
      post_info: {
        title: caption,
        privacy_level: privacyLevel,
        brand_content_toggle: brandContentToggle,
        brand_organic_toggle: brandOrganicToggle,
      },
      source_info: {
        source: "PULL_FROM_URL",
        video_url: videoUrl,
      },
    });

    return NextResponse.json({
      ...result,
      mode: accessToken === "mock-token" ? "mock" : "live",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
