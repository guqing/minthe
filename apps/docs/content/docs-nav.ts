import { foundationManifest } from "./component-manifest"
import { generatedComponentManifest } from "./generated-component-manifest"
import mintlifyComponentOrder from "./mintlify-component-order.json"

export type NavItem = {
  title: string
  href: string
}

export type NavGroup = {
  title: string
  items: NavItem[]
}

export const getStartedNav: NavItem[] = [
  { title: "Introduction", href: "/docs" },
  { title: "Install", href: "/docs/get-started/install" },
  { title: "How it works", href: "/docs/get-started/how-it-works" },
  { title: "For agents", href: "/docs/get-started/for-agents" },
]

export const foundationNav: NavItem[] = foundationManifest.map((foundation) => ({
  title: foundation.title,
  href: `/docs/foundations/${foundation.slug}`,
}))

const generatedBySlug = new Map(
  generatedComponentManifest.map((item) => [item.slug, item])
)

export const componentNav: NavItem[] = mintlifyComponentOrder
  .map(({ slug, title }) => {
    const doc = generatedBySlug.get(slug)
    if (!doc) return null
    return {
      title,
      href: `/docs/components/${slug}`,
    }
  })
  .filter((item): item is NavItem => item !== null)

export function getComponentNavEntries() {
  return mintlifyComponentOrder
    .map(({ slug, title }) => {
      const doc = generatedBySlug.get(slug)
      if (!doc) return null
      return {
        slug,
        title,
        group: "Components",
      }
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
}

export function getDocsNav(): NavGroup[] {
  return [
    {
      title: "Get started",
      items: getStartedNav,
    },
    {
      title: "Foundations",
      items: foundationNav,
    },
    {
      title: "Components",
      items: componentNav,
    },
  ]
}

export function getDocsNavItem(href: string) {
  const items = getDocsNav().flatMap((group) => group.items)
  const index = items.findIndex((item) => item.href === href)
  if (index === -1) return { prev: undefined, next: undefined }
  return {
    prev: items[index - 1],
    next: items[index + 1],
  }
}
