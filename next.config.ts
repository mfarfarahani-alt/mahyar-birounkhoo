import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for the Upweb cPanel / Passenger standalone deployment.
  output: "standalone",
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
