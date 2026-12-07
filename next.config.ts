import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for deployment on Upweb cPanel / Passenger.
  output: "standalone",
};

export default nextConfig;
