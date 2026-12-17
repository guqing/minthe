import type { ComponentDoc } from "@/content/component-doc-types"
import { legacyComponentDocs, toUnifiedDoc } from "@/content/component-docs"
import { generatedComponentDocs } from "@/content/generated-component-docs"

export function allComponentDocs(): ComponentDoc[] {
  const bySlug = new Map<string, ComponentDoc>()
  for (const doc of legacyComponentDocs) {
    bySlug.set(doc.slug, toUnifiedDoc(doc))
  }
  for (const doc of generatedComponentDocs) {
    bySlug.set(doc.slug, doc)
  }
  return [...bySlug.values()]
}

export function componentDocBySlug(slug: string): ComponentDoc | undefined {
  return allComponentDocs().find((doc) => doc.slug === slug)
}
