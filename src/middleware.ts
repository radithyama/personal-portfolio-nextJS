import { NextResponse, type NextRequest } from "next/server";

// A Content-Security-Policy with a fresh nonce per page view: only the site's own files and the
// inline scripts Next.js stamps with this nonce can run. The other security headers never change,
// so they sit in next.config.ts.
export function middleware(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const isDev = process.env.NODE_ENV === "development";
  const csp = [
    "default-src 'self'",
    // React's development build needs eval for its error overlay
    `script-src 'self' 'nonce-${nonce}'${isDev ? " 'unsafe-eval'" : ""}`,
    // next/image sets inline styles, and its blur placeholders are data: images
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; ");

  // Next.js reads the nonce from the request's policy; the layout reads x-nonce for its own scripts
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  // Pages only: static files and generated images don't run scripts
  matcher: ["/((?!_next/static|_next/image|icons/|moments/|videos/|favicon.ico|opengraph-image|robots.txt|sitemap.xml).*)"],
};
