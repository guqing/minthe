import { notFound } from "next/navigation"
import { ComponentDocView } from "@/components/component-doc-view"
import { getDocsNavItem } from "@/content/docs-nav"
import { allComponentDocs } from "@/utils/component-docs"

export function generateStaticParams() {
  return allComponentDocs().map((doc) => ({ slug: doc.slug }))
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const docs = allComponentDocs()
  const doc = docs.find((item) => item.slug === slug)

  if (!doc) {
    notFound()
  }

  const { prev, next } = getDocsNavItem(`/docs/components/${slug}`)

  return <ComponentDocView doc={doc} prev={prev} next={next} />
}
