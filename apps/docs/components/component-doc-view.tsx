import Link from "next/link"
import { Badge } from "@minthe/ui/badge"
import { CodeBlock } from "@/components/code-block"
import type { ComponentDoc } from "@/content/component-doc-types"

type TocItem = { id: string; label: string }

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="flex scroll-mt-10 flex-col gap-5">
      <h2 className="text-heading">{title}</h2>
      {children}
    </section>
  )
}

function PropTable({
  rows,
}: {
  rows: { name: string; type: string; default?: string; description: string }[]
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left text-body">
        <thead className="bg-muted text-meta text-muted-foreground">
          <tr>
            <th className="px-3 py-2 font-medium">Name</th>
            <th className="px-3 py-2 font-medium">Type</th>
            <th className="px-3 py-2 font-medium">Default</th>
            <th className="px-3 py-2 font-medium">Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-t border-border">
              <td className="px-3 py-2 font-mono text-code-sm">{row.name}</td>
              <td className="px-3 py-2 font-mono text-code-sm text-muted-foreground">
                {row.type}
              </td>
              <td className="px-3 py-2 font-mono text-code-sm text-muted-foreground">
                {row.default ?? "—"}
              </td>
              <td className="px-3 py-2 text-muted-foreground">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ComponentDocView({
  doc,
  prev,
  next,
}: {
  doc: ComponentDoc
  prev?: ComponentDoc
  next?: ComponentDoc
}) {
  const toc = (
    [
      doc.examples.length ? { id: "examples", label: "Examples" } : null,
      doc.anatomy ? { id: "anatomy", label: "Anatomy" } : null,
      doc.props?.length ? { id: "props", label: "Props" } : null,
      doc.keys?.length ? { id: "keys", label: "Keys" } : null,
      doc.stylingHooks?.length ? { id: "styling-hooks", label: "Styling hooks" } : null,
      doc.classNameContract?.length
        ? { id: "classname-contract", label: "className contract" }
        : null,
      doc.accessibility?.length ? { id: "accessibility", label: "Accessibility" } : null,
      doc.gotchas?.length ? { id: "gotchas", label: "Gotchas" } : null,
      doc.patterns?.length ? { id: "patterns", label: "Patterns" } : null,
    ] as (TocItem | null)[]
  ).filter((item): item is TocItem => item !== null)

  return (
    <div className="flex gap-10">
      <article className="flex min-w-0 flex-1 flex-col gap-10 pb-16">
        <header className="flex flex-col gap-3">
          <Badge variant="secondary" size="small">
            {doc.group}
          </Badge>
          <h1 className="text-title">{doc.title}</h1>
          <p className="max-w-2xl text-body-lg text-muted-foreground">
            {doc.description}
          </p>
          <CodeBlock
            code={
              doc.install ??
              `pnpm dlx shadcn@latest add @minthe/${doc.slug}`
            }
            language="bash"
            title="Install"
          />
        </header>

        {doc.examples.length > 0 && (
          <Section id="examples" title="Examples">
            {doc.examples.map((example) => (
              <div key={example.id} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-subheading">{example.title}</h3>
                  {example.description ? (
                    <p className="text-body text-muted-foreground">
                      {example.description}
                    </p>
                  ) : null}
                </div>
                {example.render ? (
                  <div className="rounded-lg border border-border bg-card p-6">
                    {example.render}
                  </div>
                ) : null}
                {example.code ? <CodeBlock code={example.code} /> : null}
              </div>
            ))}
          </Section>
        )}

        {doc.anatomy ? (
          <Section id="anatomy" title="Anatomy">
            <CodeBlock code={doc.anatomy} />
          </Section>
        ) : null}

        {doc.props?.length ? (
          <Section id="props" title="Props">
            {doc.props.map((part) => (
              <div key={part.part} className="flex flex-col gap-3">
                <h3 className="text-subheading">{part.part}</h3>
                <PropTable rows={part.props} />
              </div>
            ))}
          </Section>
        ) : null}

        {doc.keys?.length ? (
          <Section id="keys" title="Keys">
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-body">
                <thead className="bg-muted text-meta text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-medium">Key</th>
                    <th className="px-3 py-2 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.keys.map((row) => (
                    <tr key={row.keys} className="border-t border-border">
                      <td className="px-3 py-2 font-mono text-code-sm">
                        {row.keys}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.action}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        ) : null}

        {doc.stylingHooks?.length ? (
          <Section id="styling-hooks" title="Styling hooks">
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-body">
                <thead className="bg-muted text-meta text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-medium">Hook</th>
                    <th className="px-3 py-2 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.stylingHooks.map((hook) => (
                    <tr key={hook.name} className="border-t border-border">
                      <td className="px-3 py-2 font-mono text-code-sm">
                        {hook.name}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {hook.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        ) : null}

        {doc.classNameContract?.length ? (
          <Section id="classname-contract" title="className contract">
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-body">
                <thead className="bg-muted text-meta text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-medium">Part</th>
                    <th className="px-3 py-2 font-medium">className accepts</th>
                    <th className="px-3 py-2 font-medium">Guidance</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.classNameContract.map((row) => (
                    <tr key={row.part} className="border-t border-border">
                      <td className="px-3 py-2 font-mono text-code-sm">
                        {row.part}
                      </td>
                      <td className="px-3 py-2 font-mono text-code-sm text-muted-foreground">
                        {row.accepts}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground">
                        {row.guidance ?? "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        ) : null}

        {doc.accessibility?.length ? (
          <Section id="accessibility" title="Accessibility">
            <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground">
              {doc.accessibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>
        ) : null}

        {doc.gotchas?.length ? (
          <Section id="gotchas" title="Gotchas">
            <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground">
              {doc.gotchas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>
        ) : null}

        {doc.patterns?.length ? (
          <Section id="patterns" title="Patterns">
            {doc.patterns.map((pattern) => (
              <div key={pattern.title} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-subheading">{pattern.title}</h3>
                  {pattern.description ? (
                    <p className="text-body text-muted-foreground">
                      {pattern.description}
                    </p>
                  ) : null}
                </div>
                {pattern.render ? (
                  <div className="rounded-lg border border-border bg-card p-6">
                    {pattern.render}
                  </div>
                ) : null}
                {pattern.code ? <CodeBlock code={pattern.code} /> : null}
              </div>
            ))}
          </Section>
        ) : null}

        <div className="flex items-center justify-between gap-4 border-t border-border pt-6">
          {prev ? (
            <Link
              href={`/docs/components/${prev.slug}`}
              className="text-body text-muted-foreground hover:text-foreground"
            >
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/docs/components/${next.slug}`}
              className="text-body text-muted-foreground hover:text-foreground"
            >
              {next.title} →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </article>

      <aside className="hidden w-40 shrink-0 xl:block">
        <div className="sticky top-10 flex flex-col gap-2">
          <span className="text-meta text-muted-foreground">On this page</span>
          {toc.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-body text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>
      </aside>
    </div>
  )
}
