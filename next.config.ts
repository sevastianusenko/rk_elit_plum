import type { NextConfig } from "next";

// Security headers for every response. No Content-Security-Policy yet: Next's inline scripts need nonces, and a
// wrong CSP breaks the form silently. Add one at stage 8 if the audit asks for it.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The old site's only page besides the home page (plan/SITE-STRUCTURE.md).
  async redirects() {
    return [{ source: "/schedule-page", destination: "/contact", permanent: true }];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
