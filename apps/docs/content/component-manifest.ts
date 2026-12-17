export const foundationManifest = [
  { slug: "color", title: "Color" },
  { slug: "typography", title: "Typography" },
  { slug: "radius", title: "Radius" },
  { slug: "shadows", title: "Shadows" },
  { slug: "spacing", title: "Spacing" },
  { slug: "layout", title: "Layout" },
  { slug: "cursor", title: "Cursor" },
  { slug: "hover", title: "Hover" },
  { slug: "motion", title: "Motion" },
  { slug: "focus", title: "Focus" },
  { slug: "icons", title: "Icons" },
  { slug: "accessibility", title: "Accessibility" },
] as const

export type FoundationSlug = (typeof foundationManifest)[number]["slug"]
