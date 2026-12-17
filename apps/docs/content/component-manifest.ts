export const foundationManifest = [
  { slug: "color", title: "Color" },
  { slug: "typography", title: "Typography" },
  { slug: "radius", title: "Radius" },
  { slug: "shadows", title: "Shadows" },
] as const

export type FoundationSlug = (typeof foundationManifest)[number]["slug"]
