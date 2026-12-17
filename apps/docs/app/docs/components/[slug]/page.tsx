import { notFound } from "next/navigation"
import { ComponentDocView } from "@/components/component-doc-view"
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
