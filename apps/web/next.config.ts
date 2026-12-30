import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@philosophy/database", "@philosophy/api-client"],
};

export default nextConfig;
