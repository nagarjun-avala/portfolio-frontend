import type { NextConfig } from "next";

/**
 * Origin of the backend, without a trailing /api, for the /proxy/api rewrite.
 * API_URL (server-only) wins, then an absolute NEXT_PUBLIC_API_URL. Both may
 * end in /api, e.g. https://your-api.onrender.com/api.
 */
const apiOrigin = [process.env.API_URL, process.env.NEXT_PUBLIC_API_URL]
  .map((url) => url?.trim())
  .find((url) => url && /^https?:\/\//.test(url))
  ?.replace(/\/+$/, "")
  .replace(/\/api$/, "");

/** Security headers for every page. */
const securityHeaders = [
  // Don't let other sites put this site in a frame (clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  // Reuse TCP connections for server-side fetch calls → saves 200-500ms per request
  httpAgentOptions: { keepAlive: true },
  allowedDevOrigins: ["http://localhost:5000"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "placehold.co" },
      { protocol: "https", hostname: "github.com" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Optional same-origin path to the API, for setups that set
  // NEXT_PUBLIC_API_URL=/proxy/api together with API_URL=<backend URL>.
  async rewrites() {
    return apiOrigin
      ? [{ source: "/proxy/api/:path*", destination: `${apiOrigin}/api/:path*` }]
      : [];
  },
};

export default nextConfig;
