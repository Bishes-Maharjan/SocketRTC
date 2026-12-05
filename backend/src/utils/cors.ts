const DEV_ORIGINS = ['http://localhost:3000', 'http://127.0.0.1:3000'];

/**
 * Exact origins allowed to call the API / open a socket.
 *
 * FRONTEND_URL accepts a comma separated list so one deploy can serve the
 * production domain plus any long-lived preview domains:
 *   FRONTEND_URL=https://streamify.vercel.app,https://streamify-git-dev.vercel.app
 *
 * Falls back to the local dev origins when it is not set.
 */
export function getAllowedOrigins(): string[] {
  const configured = (process.env.FRONTEND_URL ?? '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  return configured.length > 0 ? configured : DEV_ORIGINS;
}

/**
 * Vercel gives every preview deployment a fresh hostname, so exact matching is
 * not enough during review. Set VERCEL_PREVIEW_PATTERN to a regex when you want
 * preview URLs to work:
 *   VERCEL_PREVIEW_PATTERN=^https://streamify-[a-z0-9-]+\.vercel\.app$
 */
export function isOriginAllowed(origin?: string): boolean {
  // No Origin header: curl, server-to-server, native clients, socket.io polling
  // from some proxies. Browsers always send it for cross-origin requests.
  if (!origin) return true;

  if (getAllowedOrigins().includes(origin.replace(/\/+$/, ''))) return true;

  const pattern = process.env.VERCEL_PREVIEW_PATTERN;
  if (!pattern) return false;

  try {
    return new RegExp(pattern).test(origin);
  } catch {
    console.warn('VERCEL_PREVIEW_PATTERN is not a valid regex, ignoring it');
    return false;
  }
}

/** Shared callback shape for express `cors` and socket.io. */
export function corsOrigin(
  origin: string | undefined,
  callback: (err: Error | null, allow?: boolean) => void,
): void {
  const allowed = isOriginAllowed(origin);
  if (!allowed) {
    console.warn(`Blocked CORS origin: ${origin}`);
  }
  callback(null, allowed);
}
