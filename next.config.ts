import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Retired pre-opening and seminar pages — send old links to the homepage
  async redirects() {
    return ["/charter", "/founders", "/womens-seminar"].map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
  },
};

export default nextConfig;
