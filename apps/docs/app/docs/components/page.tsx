import {
  Card,
  CardDescription,
  CardTitle,
} from "@minthe-ui/ui/card"
import { Badge } from "@minthe-ui/ui/badge"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { componentsIndexDescription } from "@/content/reference-content"
import { allComponentDocs } from "@/utils/component-docs"

export const metadata = {
  title: "Components — Minthe",
  description: componentsIndexDescription,
}

export default function ComponentsIndexPage() {
  const docs = allComponentDocs()

  return (
    <DocsPageShell
      toc={[
        { id: "overview", label: "Overview" },
        { id: "all-components", label: "All components" },
      ]}
    >
      <PageHeader
        eyebrow="Components"
        title="Components"
        description={`${docs.length} components, each with a playground, examples, props, and a className contract.`}
        copyPage={{
          markdownUrl: "/docs/components.md",
          pageUrl: "/docs/components",
        }}
      />

      <section className="flex flex-col gap-3">
        <Heading as="h2" id="all-components">
          All components
        </Heading>
        <div className="grid gap-3 sm:grid-cols-2">
          {docs.map((doc) => (
            <Card key={doc.slug} className="gap-2 p-3">
              <div className="flex items-start justify-between gap-2">
                <CardTitle
                  href={`/docs/components/${doc.slug}`}
                  stretched
                >
                  {doc.title}
                </CardTitle>
                <Badge variant="secondary" size="small" className="shrink-0">
                  @minthe-ui/{doc.slug}
                </Badge>
              </div>
              <CardDescription>{doc.description}</CardDescription>
            </Card>
          ))}
        </div>
      </section>
    </DocsPageShell>
  )
}
