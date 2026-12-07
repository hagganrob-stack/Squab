import type { NextConfig } from "next";

const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Squab Connect is an internal community platform: keep every page, image and file out of search engines.
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: supabaseHost
      ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }]
      : [],
  },
  async redirects() {
    return [
      { source: "/network", destination: "/businesses", permanent: false },
      // Customer accounts were dropped: businesses email the Squab team instead.
      { source: "/login", destination: "/about#businesses", permanent: true },
      { source: "/register", destination: "/about#businesses", permanent: true },
      { source: "/account/:path*", destination: "/about#businesses", permanent: true },
      { source: "/stories", destination: "/news", permanent: true },
      { source: "/stories/:slug", destination: "/news/:slug", permanent: true },
      // The Hide has its own page rather than a standard directory profile.
      { source: "/businesses/the-hide-cafe", destination: "/the-hide", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
