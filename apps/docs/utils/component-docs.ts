import type { ComponentDoc } from "@/content/component-doc-types"
import { generatedComponentDocs } from "@/content/generated-component-docs"

export function allComponentDocs(): ComponentDoc[] {
  return [...generatedComponentDocs]
}

export function componentDocBySlug(slug: string): ComponentDoc | undefined {
  return allComponentDocs().find((doc) => doc.slug === slug)
}
