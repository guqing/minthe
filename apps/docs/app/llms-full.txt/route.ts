import { llmsFullTxt, siteOrigin } from "@/utils/docs-markdown"

export function GET(request: Request) {
  const origin = siteOrigin(request)
  return new Response(llmsFullTxt(origin), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  })
}
