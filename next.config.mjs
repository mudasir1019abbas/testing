/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for Hostinger Node.js hosting — produces a self-contained
  // .next/standalone output the server can start with `node server.js`.
  output: "standalone",

  // "use cache" and `instant` route-segment config require this flag.
  cacheComponents: true,
  // Required alongside cacheComponents (Next.js warns if omitted).
  partialPrefetching: true,
  // Always emit metadata inside <head> (never streamed to <body>) for all bots and link previewers.
  htmlLimitedBots: /.*/,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },

  // Turbopack config is dev-only. Production CSS is handled by
  // @tailwindcss/postcss via postcss.config.mjs (see Next.js 16 CSS docs).
};

export default nextConfig;
