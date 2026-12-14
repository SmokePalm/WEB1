import type { NextConfig } from "next";

// Quité cacheComponents y partialPrefetching que mete create-next-app: en clase trabajamos sin Cache Components.
const nextConfig: NextConfig = {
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
