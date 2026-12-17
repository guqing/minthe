import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@minthe/ui", "@minthe/theme"],
  async rewrites() {
    return [
      { source: "/docs.md", destination: "/api/markdown/docs" },
      { source: "/docs/index.md", destination: "/api/markdown/docs" },
      { source: "/docs/components.md", destination: "/api/markdown/components" },
      {
        source: "/docs/components/index.md",
        destination: "/api/markdown/components",
      },
      { source: "/docs/for-agents.md", destination: "/api/markdown/for-agents" },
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
