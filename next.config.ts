import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // perezmarin.co serves the LLC page at its root; other hosts keep the personal site
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "(www\\.)?perezmarin\\.co" }],
          destination: "/perezmarin",
        },
      ],
    };
  },
};

export default nextConfig;
