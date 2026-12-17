import { notFound } from "next/navigation"
import { DocsPageShell } from "@/components/docs-page-shell"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { FoundationContent } from "@/components/foundations/foundation-primitives"
import { getDocsNavItem } from "@/content/docs-nav"
import { foundationDocs } from "@/content/foundation-docs"

export function generateStaticParams() {
  return foundationDocs.map((doc) => ({ slug: doc.slug }))
}

export default async function FoundationPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const doc = foundationDocs.find((item) => item.slug === slug)

  if (!doc) {
    notFound()
  }

  const { prev, next } = getDocsNavItem(`/docs/foundations/${doc.slug}`)

  return (
    <DocsPageShell toc={doc.sections}>
      <PageHeader
        eyebrow="Foundations"
        title={doc.title}
        description={doc.description}
        copyPage={{
          markdownUrl: `/docs/foundations/${doc.slug}.md`,
          pageUrl: `/docs/foundations/${doc.slug}`,
        }}
      />
      <FoundationContent>{doc.content}</FoundationContent>
      <PrevNext prev={prev} next={next} />
    </DocsPageShell>
  )
}
