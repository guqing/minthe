import { foundationManifest } from "./component-manifest"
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

export function getComponentNavEntries() {
  return generatedComponentManifest.map((item) => ({
    slug: item.slug,
    title: item.title,
    group: item.group,
  }))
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
