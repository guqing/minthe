import Link from "next/link"
import { notFound } from "next/navigation"
import { Badge } from "@minthe/ui/badge"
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
    <article className="flex flex-col gap-8 pb-16">
      <header className="flex flex-col gap-3">
        <Badge variant="secondary" size="small">
          Foundation
        </Badge>
        <h1 className="text-title">{doc.title}</h1>
        <p className="max-w-2xl text-body-lg text-muted-foreground">
          {doc.description}
        </p>
      </header>
      <section className="flex flex-col gap-3">{doc.content}</section>
      <div className="flex items-center justify-between gap-4 border-t border-border pt-6">
        {prev ? (
          <Link
            href={`/docs/foundations/${prev.slug}`}
            className="text-body text-muted-foreground hover:text-foreground"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/docs/foundations/${next.slug}`}
            className="text-body text-muted-foreground hover:text-foreground"
          >
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </article>
  )
}
