/**
 * Central URLs for the site and the backend API.
 */

/** Public URL of this site (canonical URLs, sitemap, robots, structured data). */
export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://nagarjun-avala.vercel.app"
).replace(/\/$/, "");

const DEFAULT_API_URL = "http://localhost:5000/api";

/**
 * Absolute API base URL for server-side fetches (pages, sitemap, metadata).
 *
 * Order of preference:
 * 1. API_URL (server-only env var), e.g. https://api.example.com/api
 * 2. NEXT_PUBLIC_API_URL, if it is absolute
 * 3. A relative NEXT_PUBLIC_API_URL (e.g. "/proxy/api") resolved against this
 *    site, so it goes through the same rewrite the browser uses. On Vercel
 *    that's SITE_URL; locally it's the Next dev server.
 */
export function getServerApiBase(): string {
    const explicit = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL;
    const url = explicit.replace(/\/$/, "");
    if (!url.startsWith("/")) return url;

    const origin = process.env.VERCEL
        ? SITE_URL
        : `http://localhost:${process.env.PORT || 3000}`;
    return `${origin}${url}`;
}
