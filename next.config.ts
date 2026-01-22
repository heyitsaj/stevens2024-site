import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    'react-tsparticles',
    'tsparticles',
    'tsparticles-engine'
  ],
  experimental: {
    optimizePackageImports: ['react-tsparticles', 'tsparticles']
  }
};

export default nextConfig;
