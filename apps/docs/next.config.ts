import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  devIndicators: false,
  distDir: process.env.NEXT_DIST_DIR || ".next",
  transpilePackages: ["@minthe-ui/ui", "@minthe-ui/theme"],
  serverExternalPackages: ["fontkit"],
  async redirects() {
    return [
      {
        source: "/docs/for-agents",
        destination: "/docs/get-started/for-agents",
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return [
      { source: "/docs.md", destination: "/api/markdown/docs" },
      { source: "/docs/index.md", destination: "/api/markdown/docs" },
      {
        source: "/docs/get-started/install.md",
        destination: "/api/markdown/get-started/install",
      },
      {
        source: "/docs/get-started/how-it-works.md",
        destination: "/api/markdown/get-started/how-it-works",
      },
      {
        source: "/docs/get-started/for-agents.md",
        destination: "/api/markdown/get-started/for-agents",
      },
      { source: "/docs/for-agents.md", destination: "/api/markdown/for-agents" },
      { source: "/docs/components.md", destination: "/api/markdown/components" },
      {
        source: "/docs/components/index.md",
        destination: "/api/markdown/components",
      },
      { source: "/docs/changelog.md", destination: "/api/markdown/changelog" },
      {
        source: "/docs/settings/registry.md",
        destination: "/api/markdown/settings/registry",
      },
      {
        source: "/docs/components/:slug.md",
        destination: "/api/markdown/components/:slug",
      },
      {
        source: "/docs/foundations/:slug.md",
        destination: "/api/markdown/foundations/:slug",
      },
    ]
  },
}

export default nextConfig
