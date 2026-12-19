import { foundationDocs } from "@/content/foundation-docs"
import {
  docsHomeSections,
  forAgentsSections,
  howItWorksSections,
  installSections,
} from "@/content/page-sections"
import {
  forAgentsDescription,
  howItWorksDescription,
  installDescription,
  introductionDescription,
} from "@/content/reference-content"
import { allComponentDocs } from "@/utils/component-docs"
import { getComponentDocToc } from "@/utils/component-doc-sections"

export type SearchEntry = {
  id: string
  kind: "page" | "section" | "prop"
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
    kind: "page",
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
      kind: "section",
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
    key: "get-started/install",
    title: "Install",
    group: "Get started",
    description: installDescription,
    href: "/docs/get-started/install",
    sections: installSections,
  })
  addPageWithSections(entries, {
    key: "get-started/how-it-works",
    title: "How it works",
    group: "Get started",
    description: howItWorksDescription,
    href: "/docs/get-started/how-it-works",
    sections: howItWorksSections,
  })
  addPageWithSections(entries, {
    key: "get-started/for-agents",
    title: "For agents",
    group: "Get started",
    description: forAgentsDescription,
    href: "/docs/get-started/for-agents",
    sections: forAgentsSections,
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
      group: "Components",
      description: doc.description,
      href: `/docs/components/${doc.slug}`,
      sections: toc,
      keywords: [
        doc.slug,
        ...doc.examples.map((example) => example.title),
        ...(doc.patterns?.map((pattern) => pattern.title) ?? []),
      ].join(" "),
    })
    for (const part of doc.props ?? []) {
      for (const prop of part.props) {
        entries.push({
          id: `components/${doc.slug}#prop-${part.part} ${prop.name}`,
          kind: "prop",
          title: `${part.part} ${prop.name}`,
          pageTitle: doc.title,
          group: "Components",
          description: [prop.type, prop.description].filter(Boolean).join(" "),
          href: `/docs/components/${doc.slug}#api`,
          keywords: prop.name,
        })
      }
    }
  }

  return entries
}
