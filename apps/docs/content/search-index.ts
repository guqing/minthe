import { foundationDocs } from "@/content/foundation-docs"
import {
  changelogSections,
  componentsIndexSections,
  docsHomeSections,
  forAgentsSections,
  registrySections,
} from "@/content/page-sections"
import {
  introductionDescription,
  changelogDescription,
  forAgentsDescription,
  registryDescription,
} from "@/content/reference-content"
import { allComponentDocs } from "@/utils/component-docs"
import { getComponentDocToc } from "@/utils/component-doc-sections"

export type SearchEntry = {
  id: string
  title: string
  pageTitle: string
  group: string
  description: string
  href: string
  section?: string
  keywords?: string
}

function addPageWithSections(
  entries: SearchEntry[],
  page: {
    key: string
    title: string
    group: string
    description: string
    href: string
    sections: readonly { id: string; label: string }[]
    keywords?: string
  }
) {
  entries.push({
    id: page.key,
    title: page.title,
    pageTitle: page.title,
    group: page.group,
    description: page.description,
    href: page.href,
    keywords: page.keywords,
  })

  for (const section of page.sections) {
    if (section.id === "overview") continue
    entries.push({
      id: `${page.key}#${section.id}`,
      title: section.label,
      pageTitle: page.title,
      group: page.group,
      description: "",
      href: `${page.href}#${section.id}`,
      section: section.label,
    })
  }
}

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = []

  addPageWithSections(entries, {
    key: "docs",
    title: "Introduction",
    group: "Get started",
    description: introductionDescription,
    href: "/docs",
    sections: docsHomeSections,
  })
  addPageWithSections(entries, {
    key: "components-index",
    title: "Components",
    group: "Get started",
    description: "Browse every Minthe component by category.",
    href: "/docs/components",
    sections: componentsIndexSections,
  })
  addPageWithSections(entries, {
    key: "for-agents",
    title: "For agents",
    group: "Get started",
    description: forAgentsDescription,
    href: "/docs/for-agents",
    sections: forAgentsSections,
  })
  addPageWithSections(entries, {
    key: "changelog",
    title: "Changelog",
    group: "Get started",
    description: changelogDescription,
    href: "/docs/changelog",
    sections: changelogSections,
  })
  addPageWithSections(entries, {
    key: "registry",
    title: "Registry",
    group: "Get started",
    description: registryDescription,
    href: "/docs/settings/registry",
    sections: registrySections,
  })

  for (const foundation of foundationDocs) {
    addPageWithSections(entries, {
      key: `foundations/${foundation.slug}`,
      title: foundation.title,
      group: "Foundations",
      description: foundation.description,
      href: `/docs/foundations/${foundation.slug}`,
      sections: foundation.sections,
      keywords: foundation.slug,
    })
  }

  for (const doc of allComponentDocs()) {
    const toc = getComponentDocToc(doc)
    addPageWithSections(entries, {
      key: `components/${doc.slug}`,
      title: doc.title,
      group: doc.group,
      description: doc.description,
      href: `/docs/components/${doc.slug}`,
      sections: toc,
      keywords: [
        doc.slug,
        doc.group,
        ...doc.examples.map((example) => example.title),
        ...(doc.patterns?.map((pattern) => pattern.title) ?? []),
      ].join(" "),
    })
  }

  return entries
}
