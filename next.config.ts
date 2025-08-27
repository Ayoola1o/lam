import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['http://172.20.10.2:3001', 'http://172.20.10.2:3000'],
  reactStrictMode: true
};

export default nextConfig;
