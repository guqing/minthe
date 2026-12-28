import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  transpilePackages: ["@minthe-ui/ui", "@minthe-ui/theme"],
}

export default nextConfig
