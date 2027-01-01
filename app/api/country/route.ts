/**
 * The visitor's two-letter country code, for VisitorTracker. Vercel works it
 * out from the IP address and adds the header; elsewhere (local development)
 * the country is null. Must run per request, so it is never cached.
 */
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country");
  return Response.json({ country }, { headers: { "Cache-Control": "private, no-store" } });
}
