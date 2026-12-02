import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  agentRules: false,
  images: { formats: ["image/webp", "image/avif"], qualities: [75, 90] },
  turbopack: {
    rules: {
      "**/globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
