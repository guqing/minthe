import { notFound } from "next/navigation"
import { Badge } from "@minthe/ui/badge"
import { componentDocs } from "@/content/component-docs"

export function generateStaticParams() {
  return componentDocs.map((doc) => ({ slug: doc.slug }))
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const doc = componentDocs.find((item) => item.slug === slug)

  if (!doc) {
    notFound()
  }

  return (
    <article className="flex flex-col gap-8 pb-16">
      <header className="flex flex-col gap-3">
        <Badge variant="secondary" size="small">
          Component
        </Badge>
        <h1 className="text-title">{doc.title}</h1>
        <p className="max-w-2xl text-body-lg text-muted-foreground">
          {doc.description}
        </p>
        <pre className="w-fit max-w-full overflow-x-auto rounded-md border border-border bg-card px-3 py-2 font-mono text-code-sm text-muted-foreground">
          <code>pnpm dlx shadcn@latest add @minthe/{doc.slug}</code>
        </pre>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-heading">Preview</h2>
        <div className="rounded-lg border border-border bg-card p-6">
          {doc.demo}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-heading">Props</h2>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-body">
            <thead className="bg-muted text-meta text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Name</th>
                <th className="px-3 py-2 font-medium">Type</th>
                <th className="px-3 py-2 font-medium">Default</th>
                <th className="px-3 py-2 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {doc.props.map((prop) => (
                <tr key={prop.name} className="border-t border-border">
                  <td className="px-3 py-2 font-mono text-code-sm">
                    {prop.name}
                  </td>
                  <td className="px-3 py-2 font-mono text-code-sm text-muted-foreground">
                    {prop.type}
                  </td>
                  <td className="px-3 py-2 font-mono text-code-sm text-muted-foreground">
                    {prop.default ?? "—"}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {prop.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-heading">className contract</h2>
        <p className="max-w-2xl text-body text-muted-foreground">
          {doc.classNameContract}
        </p>
      </section>
    </article>
  )
}
