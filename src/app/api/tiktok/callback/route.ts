import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import { exchangeCodeForTokens } from "@/lib/tiktok/oauth";
import { saveTokens } from "@/lib/tiktok/token-store";
import type { TikTokTokenResponse } from "@/lib/tiktok/types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");

  if (error) {
    return NextResponse.json({ error, message: searchParams.get("error_description") }, { status: 400 });
  }

  if (!code || !state) {
    return NextResponse.json({ error: "Missing code or state parameter" }, { status: 400 });
  }

  const cookieStore = await cookies();
  const storedState = cookieStore.get("tiktok_oauth_state")?.value;
  const codeVerifier = cookieStore.get("tiktok_code_verifier")?.value;

  if (!storedState || storedState !== state || !codeVerifier) {
    return NextResponse.json({ error: "Invalid OAuth state. Please try again." }, { status: 400 });
  }

  cookieStore.delete("tiktok_oauth_state");
  cookieStore.delete("tiktok_code_verifier");

  try {
    const response = await exchangeCodeForTokens(code, codeVerifier);
    const body = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: "Token exchange failed", details: body },
        { status: response.status },
      );
    }

    const tokenData = body as TikTokTokenResponse;
    saveTokens(tokenData);

    const baseUrl = process.env.APP_BASE_URL ?? "http://localhost:3000";
    return NextResponse.redirect(`${baseUrl}/admin/upload?connected=true`);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
