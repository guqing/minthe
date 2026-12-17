import { notFound } from "next/navigation"
import { ComponentDocView } from "@/components/component-doc-view"
import { legacyComponentDocs, toUnifiedDoc } from "@/content/component-docs"
import { generatedComponentDocs } from "@/content/generated-component-docs"
import type { ComponentDoc } from "@/content/component-doc-types"

function allDocs(): ComponentDoc[] {
  const bySlug = new Map<string, ComponentDoc>()
  for (const doc of legacyComponentDocs) {
    bySlug.set(doc.slug, toUnifiedDoc(doc))
  }
  for (const doc of generatedComponentDocs) {
    bySlug.set(doc.slug, doc)
  }
  return [...bySlug.values()]
}

export function generateStaticParams() {
  return allDocs().map((doc) => ({ slug: doc.slug }))
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const docs = allDocs()
  const index = docs.findIndex((doc) => doc.slug === slug)

  if (index === -1) {
    notFound()
  }

  return (
    <ComponentDocView
      doc={docs[index]}
      prev={docs[index - 1]}
      next={docs[index + 1]}
    />
  )
}
