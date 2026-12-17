import type { ComponentDoc } from "@/content/component-doc-types"

export type TocItem = {
  id: string
  label: string
}

export function hasLintContract(doc: ComponentDoc) {
  return Boolean(
    doc.lintContract?.rows.length || doc.classNameContract?.length
  )
}

export function getComponentDocToc(
  doc: ComponentDoc,
  hasApi = Boolean(doc.props?.length)
): TocItem[] {
  const items: TocItem[] = [{ id: "overview", label: "Overview" }]

  if (doc.examples.length > 0) {
    items.push({ id: "examples", label: "Examples" })
  }
  if (hasApi) {
    items.push({ id: "api", label: "API" })
  }
  if (hasLintContract(doc)) {
    items.push({ id: "lint-contract", label: "Lint contract" })
  }

  return items
}
