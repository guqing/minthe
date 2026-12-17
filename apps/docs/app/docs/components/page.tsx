import {
  Card,
  CardDescription,
  CardTitle,
} from "@minthe/ui/card"
import { Badge } from "@minthe/ui/badge"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { componentGroupOrder } from "@/content/docs-nav"
import { componentsIndexDescription } from "@/content/reference-content"
import { allComponentDocs } from "@/utils/component-docs"
import { slugifyHeading } from "@/utils/slug"

export const metadata = {
  title: "Components — Minthe",
  description: componentsIndexDescription,
}

export default function ComponentsIndexPage() {
  const docs = allComponentDocs()
  const groups = new Map<string, typeof docs>()
  for (const doc of docs) {
    const list = groups.get(doc.group) ?? []
    list.push(doc)
    groups.set(doc.group, list)
  }

  const orderedGroupNames = [
    ...componentGroupOrder,
    ...[...groups.keys()].filter(
      (name) => !(componentGroupOrder as readonly string[]).includes(name)
    ),
  ].filter((name) => groups.has(name))

  const toc = [
    { id: "overview", label: "Overview" },
    ...orderedGroupNames.map((name) => ({
      id: `group-${slugifyHeading(name)}`,
      label: name,
    })),
  ]

  return (
    <DocsPageShell toc={toc}>
      <PageHeader
        eyebrow="Get started"
        title="Components"
        description={`${docs.length} 个组件，按类别组织。每个组件页都有交互 playground、示例、Props 卡片和 className 合同。`}
        copyPage={{
          markdownUrl: "/docs/components.md",
          pageUrl: "/docs/components",
        }}
      />

      {orderedGroupNames.map((groupName) => {
        const items = [...(groups.get(groupName) ?? [])].sort((a, b) =>
          a.title.localeCompare(b.title, "en")
        )
        return (
          <section key={groupName} className="flex flex-col gap-3">
            <Heading as="h2" id={`group-${slugifyHeading(groupName)}`}>
              {groupName}
            </Heading>
            <div className="grid gap-3 sm:grid-cols-2">
              {items.map((doc) => (
                <Card key={doc.slug} className="gap-2 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle
                      href={`/docs/components/${doc.slug}`}
                      stretched
                    >
                      {doc.title}
                    </CardTitle>
                    <Badge variant="secondary" size="small" className="shrink-0">
                      @minthe/{doc.slug}
                    </Badge>
                  </div>
                  <CardDescription>{doc.description}</CardDescription>
                </Card>
              ))}
            </div>
          </section>
        )
      })}
    </DocsPageShell>
  )
}
