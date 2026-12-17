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
  const doc = foundationDocs.find((item) => item.slug === slug)

  if (!doc) {
    notFound()
  }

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
    </article>
  )
}
