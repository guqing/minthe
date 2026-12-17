import { foundationDocs } from "@/content/foundation-docs"
import { componentDocBySlug } from "@/utils/component-docs"
import {
  changelogMarkdown,
  componentDocToMarkdown,
  componentsIndexMarkdown,
  forAgentsMarkdown,
  foundationDocToMarkdown,
  howItWorksMarkdown,
  installMarkdown,
  introductionMarkdown,
  registryMarkdown,
  siteOrigin,
} from "@/utils/docs-markdown"

function notFound() {
  return new Response("Not found\n", {
    status: 404,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}

function markdownResponse(body: string) {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  })
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params
  const parts = path.map((part) => part.replace(/\.md$/, ""))
  const origin = siteOrigin(request)

  if (parts.length === 1 && parts[0] === "docs") {
    return markdownResponse(introductionMarkdown({ origin }))
  }
  if (
    parts.length === 2 &&
    parts[0] === "get-started" &&
    parts[1] === "install"
  ) {
    return markdownResponse(installMarkdown({ origin }))
  }
  if (
    parts.length === 2 &&
    parts[0] === "get-started" &&
    parts[1] === "how-it-works"
  ) {
    return markdownResponse(howItWorksMarkdown({ origin }))
  }
  if (
    (parts.length === 2 &&
      parts[0] === "get-started" &&
      parts[1] === "for-agents") ||
    (parts.length === 1 && parts[0] === "for-agents")
  ) {
    return markdownResponse(forAgentsMarkdown({ origin }))
  }
  if (parts.length === 1 && parts[0] === "components") {
    return markdownResponse(componentsIndexMarkdown({ origin }))
  }
  if (parts.length === 1 && parts[0] === "changelog") {
    return markdownResponse(changelogMarkdown({ origin }))
  }
  if (
    (parts.length === 1 && parts[0] === "registry") ||
    (parts.length === 2 && parts[0] === "settings" && parts[1] === "registry")
  ) {
    return markdownResponse(registryMarkdown({ origin }))
  }

  if (parts.length === 2 && parts[0] === "components") {
    const doc = componentDocBySlug(parts[1])
    if (!doc) return notFound()
    return markdownResponse(componentDocToMarkdown(doc, { origin }))
  }

  if (parts.length === 2 && parts[0] === "foundations") {
    const doc = foundationDocs.find((item) => item.slug === parts[1])
    if (!doc) return notFound()
    return markdownResponse(foundationDocToMarkdown(doc, { origin }))
  }

  return notFound()
}
