import type { NextConfig } from "next";

// Sent with every response. The Content-Security-Policy needs a nonce per request, so it is in src/middleware.ts.
const securityHeaders = [
  // HTTPS only, for a year. This host only: subdomains such as Planit decide for themselves.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A short address for a CV: radithyama.site/sambung
  async redirects() {
    return [{ source: "/sambung", destination: "/projects/sambung", permanent: false }];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
