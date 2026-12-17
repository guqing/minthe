import { notFound } from "next/navigation"
import { DocsPageShell } from "@/components/docs-page-shell"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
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
  const index = foundationDocs.findIndex((item) => item.slug === slug)

  if (index === -1) {
    notFound()
  }

  const doc = foundationDocs[index]
  const prev = foundationDocs[index - 1]
  const next = foundationDocs[index + 1]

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
      {doc.content}
      <PrevNext
        prev={
          prev
            ? {
                title: prev.title,
                href: `/docs/foundations/${prev.slug}`,
              }
            : undefined
        }
        next={
          next
            ? {
                title: next.title,
                href: `/docs/foundations/${next.slug}`,
              }
            : undefined
        }
      />
    </DocsPageShell>
  )
}
