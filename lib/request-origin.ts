import type { NextRequest } from "next/server";

export function requestOrigin(request: NextRequest) {
  const host = request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.slice(0, -1);
  if (!host || (protocol !== "http" && protocol !== "https")) return request.nextUrl.origin;

  // Next.js can normalize its internal URL to localhost behind a proxy.
  try {
    const url = new URL(protocol + "://" + host);
    if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
      return request.nextUrl.origin;
    }
    return url.origin;
  } catch {
    return request.nextUrl.origin;
  }
}
