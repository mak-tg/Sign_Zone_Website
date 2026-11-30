import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
  async redirects() {
    return [
      {
        source: '/guides/commercial-sign-cost-dfw',
        destination: '/quote',
        permanent: true,
      },
      {
        source: '/financing',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/toolkit',
        destination: '/guides',
        permanent: true,
      },
      {
        source: '/resources',
        destination: '/guides',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
