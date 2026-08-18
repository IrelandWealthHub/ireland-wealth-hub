import { getTikTokConfig } from "@/lib/tiktok/oauth";
import type {
  CreatorInfoResponse,
  PublishInitRequest,
  PublishInitResponse,
  PublishStatusResponse,
  TikTokApiError,
} from "@/lib/tiktok/types";
import { TIKTOK_API_BASE } from "@/lib/tiktok/types";

export class TikTokApiClientError extends Error {
  constructor(
    message: string,
    public code: string,
    public status: number,
  ) {
    super(message);
    this.name = "TikTokApiClientError";
  }
}

function mockCreatorInfo(): CreatorInfoResponse {
  return {
    data: {
      creator_username: "mock_user",
      creator_nickname: "Mock Creator",
      privacy_level_options: ["SELF_ONLY", "MUTUAL_FOLLOW_FRIENDS", "PUBLIC_TO_EVERYONE"],
      comment_disabled: false,
      duet_disabled: false,
      stitch_disabled: false,
      max_video_post_duration_sec: 600,
    },
  };
}

function mockPublishInit(): PublishInitResponse {
  return {
    data: {
      publish_id: `mock-${Date.now()}`,
      upload_url: "https://open.tiktokapis.com/mock/upload",
    },
  };
}

function mockPublishStatus(publishId: string): PublishStatusResponse {
  return {
    data: {
      status: "PUBLISH_COMPLETE",
      publicly_available_post_id: [publishId],
    },
  };
}

async function parseError(response: Response): Promise<TikTokApiError> {
  try {
    const body = (await response.json()) as { error?: TikTokApiError };
    return body.error ?? { code: "unknown", message: response.statusText };
  } catch {
    return { code: "unknown", message: response.statusText };
  }
}

export async function queryCreatorInfo(accessToken: string): Promise<CreatorInfoResponse> {
  const { isConfigured } = getTikTokConfig();

  if (!isConfigured) {
    return mockCreatorInfo();
  }

  const response = await fetch(`${TIKTOK_API_BASE}/v2/post/publish/creator_info/query/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8",
    },
  });

  if (!response.ok) {
    const error = await parseError(response);
    throw new TikTokApiClientError(error.message, error.code, response.status);
  }

  return response.json() as Promise<CreatorInfoResponse>;
}

export async function initVideoPublish(
  accessToken: string,
  body: PublishInitRequest,
): Promise<PublishInitResponse> {
  const { isConfigured } = getTikTokConfig();

  if (!isConfigured) {
    return mockPublishInit();
  }

  const response = await fetch(`${TIKTOK_API_BASE}/v2/post/publish/video/init/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await parseError(response);
    throw new TikTokApiClientError(error.message, error.code, response.status);
  }

  return response.json() as Promise<PublishInitResponse>;
}

export async function queryPublishStatus(
  accessToken: string,
  publishId: string,
): Promise<PublishStatusResponse> {
  const { isConfigured } = getTikTokConfig();

  if (!isConfigured) {
    return mockPublishStatus(publishId);
  }

  const response = await fetch(`${TIKTOK_API_BASE}/v2/post/publish/status/fetch/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify({ publish_id: publishId }),
  });

  if (!response.ok) {
    const error = await parseError(response);
    throw new TikTokApiClientError(error.message, error.code, response.status);
  }

  return response.json() as Promise<PublishStatusResponse>;
}
