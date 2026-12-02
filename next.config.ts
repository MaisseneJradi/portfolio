import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` emits plain HTML/CSS/JS in `out/`.
  output: "export",
  images: { unoptimized: true },
  // cacheComponents is left off: it rejects the `dynamic = "force-static"`
  // config that static export requires on metadata routes (sitemap, robots, OG).
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
