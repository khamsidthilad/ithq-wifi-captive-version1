/** Backend origin used by `next.config.ts` rewrites (server-only). */
export const API_PROXY_TARGET =
  process.env.API_PROXY_TARGET ??
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "http://localhost:3107";

/**
 * Browser API root. Leave empty in development to call same-origin `/api/*`
 * (proxied to `API_PROXY_TARGET` via `next.config.ts`).
 */
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export const API_V1_BASE = API_BASE ? `${API_BASE}/api/v1` : "/api/v1";
