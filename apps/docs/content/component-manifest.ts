export const componentManifest = [
  { slug: "button", title: "Button" },
  { slug: "badge", title: "Badge" },
  { slug: "kbd", title: "Kbd" },
  { slug: "input", title: "Input" },
  { slug: "textarea", title: "Textarea" },
  { slug: "field", title: "Field" },
  { slug: "label", title: "Label" },
  { slug: "checkbox", title: "Checkbox" },
  { slug: "radio", title: "Radio" },
  { slug: "switch", title: "Switch" },
  { slug: "segmented-control", title: "Segmented control" },
  { slug: "spinner", title: "Spinner" },
  { slug: "skeleton", title: "Skeleton" },
  { slug: "separator", title: "Separator" },
  { slug: "scroll-area", title: "Scroll area" },
] as const

export type ComponentSlug = (typeof componentManifest)[number]["slug"]

export const foundationManifest = [
  { slug: "color", title: "Color" },
  { slug: "typography", title: "Typography" },
  { slug: "radius", title: "Radius" },
  { slug: "shadows", title: "Shadows" },
] as const

export type FoundationSlug = (typeof foundationManifest)[number]["slug"]
