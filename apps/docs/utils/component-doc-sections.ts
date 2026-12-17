import type { ComponentDoc } from "@/content/component-doc-types"

export type TocItem = {
  id: string
  label: string
}

export function getComponentDocToc(doc: ComponentDoc): TocItem[] {
  const items: TocItem[] = [{ id: "overview", label: "Overview" }]

  if (doc.playground) {
    items.push({ id: "preview", label: "Preview" })
  }
  if (doc.examples.length > 0) {
    items.push({ id: "examples", label: "Examples" })
  }
  items.push({ id: "installation", label: "Installation" })
  if (doc.anatomy) {
    items.push({ id: "anatomy", label: "Anatomy" })
  }
  if (doc.props?.length) {
    items.push({ id: "props", label: "Props" })
  }
  if (doc.keys?.length) {
    items.push({ id: "keys", label: "Keys" })
  }
  if (doc.stylingHooks?.length) {
    items.push({ id: "styling-hooks", label: "Styling hooks" })
  }
  if (doc.classNameContract?.length) {
    items.push({ id: "classname-contract", label: "className contract" })
  }
  if (doc.accessibility?.length) {
    items.push({ id: "accessibility", label: "Accessibility" })
  }
  if (doc.gotchas?.length) {
    items.push({ id: "gotchas", label: "Gotchas" })
  }
  if (doc.patterns?.length) {
    items.push({ id: "patterns", label: "Patterns" })
  }

  return items
}
