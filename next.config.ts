import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/schools/:slug(west-davidson|partriots)/:section(events|news)/sch-west-davidson-:item",
        destination: "/schools/partriots/:section/sch-partriots-:item",
        permanent: true,
      },
      {
        source: "/schools/west-davidson/:path*",
        destination: "/schools/partriots/:path*",
        permanent: true,
      },
    ];
  },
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
};

export default nextConfig;
