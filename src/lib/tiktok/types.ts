export interface TikTokTokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  refresh_expires_in: number;
  open_id: string;
  scope: string;
  token_type: string;
}

export interface StoredTokens {
  openId: string;
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: number;
  refreshTokenExpiresAt: number;
  scope: string;
  updatedAt: string;
}

export interface CreatorInfo {
  creator_avatar_url?: string;
  creator_username?: string;
  creator_nickname?: string;
  privacy_level_options: string[];
  comment_disabled: boolean;
  duet_disabled: boolean;
  stitch_disabled: boolean;
  max_video_post_duration_sec: number;
}

export interface CreatorInfoResponse {
  data: CreatorInfo;
  error?: TikTokApiError;
}

export interface PublishInitRequest {
  post_info: {
    title: string;
    privacy_level: string;
    disable_duet?: boolean;
    disable_comment?: boolean;
    disable_stitch?: boolean;
    video_cover_timestamp_ms?: number;
    brand_content_toggle?: boolean;
    brand_organic_toggle?: boolean;
  };
  source_info: {
    source: "FILE_UPLOAD" | "PULL_FROM_URL";
    video_url?: string;
    video_size?: number;
    chunk_size?: number;
    total_chunk_count?: number;
  };
}

export interface PublishInitResponse {
  data?: {
    publish_id: string;
    upload_url?: string;
  };
  error?: TikTokApiError;
}

export interface PublishStatusResponse {
  data?: {
    status: string;
    fail_reason?: string;
    publicly_available_post_id?: string[];
  };
  error?: TikTokApiError;
}

export interface TikTokApiError {
  code: string;
  message: string;
  log_id?: string;
}

export interface ManualPublishRequest {
  videoUrl: string;
  caption: string;
  privacyLevel: string;
  brandContentToggle: boolean;
  brandOrganicToggle: boolean;
}

export const TIKTOK_SCOPES = ["user.info.basic", "video.upload", "video.publish"] as const;

export const TIKTOK_API_BASE = "https://open.tiktokapis.com";
