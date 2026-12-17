import { componentManifest, foundationManifest } from "./component-manifest"
import { generatedComponentManifest } from "./generated-component-manifest"

export type NavItem = {
  title: string
  href: string
}

export type NavGroup = {
  title: string
  items: NavItem[]
}

export const componentGroupOrder = [
  "Form controls",
  "Overlays",
  "Navigation",
  "Content",
  "Media",
  "Blocks",
] as const

// Legacy phase-1 docs all shared "Form controls" as their group. Keep the
// category labels consistent with the generated component docs instead.
const legacyComponentGroups: Record<string, string> = {
  button: "Form controls",
  badge: "Content",
  kbd: "Content",
  input: "Form controls",
  textarea: "Form controls",
  field: "Form controls",
  label: "Form controls",
  checkbox: "Form controls",
  radio: "Form controls",
  switch: "Form controls",
  "segmented-control": "Form controls",
  spinner: "Content",
  skeleton: "Content",
  separator: "Navigation",
  "scroll-area": "Navigation",
}

export function componentGroupForSlug(
  slug: string,
  fallback = "Content"
): string {
  return legacyComponentGroups[slug] ?? fallback
}

export function getComponentNavEntries() {
  const entries = new Map<string, { slug: string; title: string; group: string }>()

  for (const item of componentManifest) {
    entries.set(item.slug, {
      slug: item.slug,
      title: item.title,
      group: componentGroupForSlug(item.slug),
    })
  }
  for (const item of generatedComponentManifest) {
    entries.set(item.slug, {
      slug: item.slug,
      title: item.title,
      group: item.group,
    })
  }

  return [...entries.values()]
}

export function getDocsNav(): NavGroup[] {
  const groups: NavGroup[] = [
    {
      title: "Get started",
      items: [
        { title: "Introduction", href: "/docs" },
        { title: "Components", href: "/docs/components" },
        { title: "For agents", href: "/docs/for-agents" },
        { title: "Changelog", href: "/docs/changelog" },
        { title: "Registry", href: "/docs/settings/registry" },
      ],
    },
    {
      title: "Foundations",
      items: foundationManifest.map((foundation) => ({
        title: foundation.title,
        href: `/docs/foundations/${foundation.slug}`,
      })),
    },
  ]

  const byGroup = new Map<string, NavItem[]>()
  for (const item of getComponentNavEntries()) {
    const list = byGroup.get(item.group) ?? []
    list.push({
      title: item.title,
      href: `/docs/components/${item.slug}`,
    })
    byGroup.set(item.group, list)
  }

  const groupNames = [
    ...componentGroupOrder,
    ...[...byGroup.keys()].filter(
      (name) =>
        !(componentGroupOrder as readonly string[]).includes(name)
    ),
  ]

  for (const groupName of groupNames) {
    const items = byGroup.get(groupName)
    if (!items?.length) continue
    groups.push({
      title: groupName,
      items: items.sort((a, b) => a.title.localeCompare(b.title, "en")),
    })
  }

  return groups
}
