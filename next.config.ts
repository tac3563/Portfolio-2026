import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
// Vercel's preview toolbar loads from vercel.live, and only previews show it.
const vercelLive = process.env.VERCEL_ENV === "preview" ? " https://vercel.live" : "";

// No nonces: they would force every page to render on demand and switch off Cache Components, so
// scripts are limited to this site (including BotID and Web Analytics) and Next's inline ones.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${vercelLive}`,
  `style-src 'self' 'unsafe-inline'${vercelLive}`,
  `img-src 'self' data: blob:${vercelLive ? `${vercelLive} https://vercel.com` : ""}`,
  `font-src 'self'${vercelLive ? `${vercelLive} https://assets.vercel.com` : ""}`,
  `connect-src 'self'${vercelLive ? `${vercelLive} wss://ws-us3.pusher.com` : ""}`,
  "media-src 'self'",
  "worker-src 'self' blob:",
  `frame-src 'none'${vercelLive}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  // Content is read from disk on the server, so ship the Markdown with every route.
  outputFileTracingIncludes: {
    "/*": ["./src/content/**/*.md"],
  },
  experimental: {
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
