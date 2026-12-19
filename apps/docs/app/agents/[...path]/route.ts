import {
  agentDocMarkdown,
  agentDocsIndexMarkdown,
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
  const origin = siteOrigin(request)

  if (path.length === 1 && path[0] === "index.md") {
    return markdownResponse(agentDocsIndexMarkdown(origin))
  }
  if (path.length === 1 && path[0].endsWith(".md")) {
    const body = agentDocMarkdown(path[0].slice(0, -3), origin)
    if (!body) return notFound()
    return markdownResponse(body)
  }
  return notFound()
}
