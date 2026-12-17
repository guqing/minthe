import Link from "next/link"
import type { ComponentDoc, PropRow } from "@/content/component-doc-types"
import { CodeBlock, InstallCommand } from "@/components/code-block"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PreviewCard } from "@/components/preview-card"
import { PrevNext } from "@/components/prev-next"
import { getComponentDocToc } from "@/utils/component-doc-sections"
import { createHeadingIdFactory } from "@/utils/slug"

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
    <section className="flex flex-col gap-4">
      <Heading as="h2" id={id}>
        {title}
      </Heading>
      {children}
    </section>
  )
}

function DataTable({
  head,
  rows,
}: {
  head: string[]
  rows: React.ReactNode[][]
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-weak">
      <table className="w-full text-left text-body">
        <thead className="bg-muted text-meta text-muted-foreground">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-3 py-2">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-border">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-3 py-2 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function PropCard({ prop }: { prop: PropRow }) {
  const required =
    prop.required ?? /必填|required/i.test(prop.description)
  const description = prop.description.replace(/^必填。\s*/, "")
  const hasDefault =
    prop.default !== undefined &&
    prop.default !== "" &&
    prop.default !== "—"

  return (
    <div
      data-slot="prop-card"
      className="flex flex-col gap-1.5 rounded-lg border border-border bg-card px-3 py-2.5 shadow-weak"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <code className="font-mono text-code-sm text-foreground">
          {prop.name}
          {required ? (
            <span aria-label="required" className="ml-0.5 text-destructive">
              *
            </span>
          ) : null}
        </code>
        <code className="font-mono text-code-sm text-muted-foreground">
          {prop.type}
        </code>
      </div>
      <p className="text-body text-muted-foreground">{description}</p>
      {hasDefault ? (
        <div className="flex items-center gap-1.5 border-t border-border pt-2 text-meta-sm text-muted-foreground">
          <span>Default</span>
          <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-code-sm text-foreground">
            {prop.default}
          </code>
        </div>
      ) : null}
    </div>
  )
}

function ExampleBody({
  id,
  title,
  description,
  render,
  code,
}: {
  id: string
  title: string
  description?: string
  render?: React.ReactNode
  code?: string
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Heading as="h3" id={id}>
          {title}
        </Heading>
        {description ? (
          <p className="max-w-prose text-body text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {render ? (
        <PreviewCard code={code} language="tsx">
          {render}
        </PreviewCard>
      ) : code ? (
        <CodeBlock code={code} language="tsx" />
      ) : null}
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
  const toc = getComponentDocToc(doc)
  const nextHeadingId = createHeadingIdFactory(toc.map((item) => item.id))
  const exampleIds = doc.examples.map((example) =>
    nextHeadingId(example.id || example.title, "example-")
  )
  const partIds = (doc.props ?? []).map((part) =>
    nextHeadingId(part.part, "part-")
  )
  const patternIds = (doc.patterns ?? []).map((pattern) =>
    nextHeadingId(pattern.title, "pattern-")
  )

  return (
    <DocsPageShell toc={toc}>
      <PageHeader
        eyebrow={doc.group}
        title={doc.title}
        description={doc.description}
        copyPage={{
          markdownUrl: `/docs/components/${doc.slug}.md`,
          pageUrl: `/docs/components/${doc.slug}`,
        }}
      />

      {doc.playground ? (
        <section id="preview" className="scroll-mt-20">
          {doc.playground}
        </section>
      ) : null}

      {doc.examples.length > 0 && (
        <Section id="examples" title="Examples">
          {doc.examples.map((example, index) => (
            <ExampleBody
              key={example.id}
              id={exampleIds[index]}
              title={example.title}
              description={example.description}
              render={example.render}
              code={example.code}
            />
          ))}
        </Section>
      )}

      <Section id="installation" title="Installation">
        <p className="text-body text-muted-foreground">
          Install from the{" "}
          <Link
            href="/docs/settings/registry"
            className="text-foreground underline underline-offset-2"
          >
            Minthe registry
          </Link>
          . The source is copied into your project.
        </p>
        <InstallCommand slug={doc.slug} command={doc.install} />
      </Section>

      {doc.anatomy ? (
        <Section id="anatomy" title="Anatomy">
          <CodeBlock code={doc.anatomy} language="tsx" collapsible={false} />
        </Section>
      ) : null}

      {doc.props?.length ? (
        <Section id="props" title="Props">
          {doc.props.map((part, partIndex) => (
            <div key={part.part} className="flex flex-col gap-2">
              <Heading as="h3" id={partIds[partIndex]}>
                {part.part}
              </Heading>
              <div className="flex flex-col gap-2">
                {part.props.map((prop) => (
                  <PropCard key={prop.name} prop={prop} />
                ))}
              </div>
            </div>
          ))}
        </Section>
      ) : null}

      {doc.keys?.length ? (
        <Section id="keys" title="Keys">
          <DataTable
            head={["Key", "Action"]}
            rows={doc.keys.map((row) => [
              <code
                key="keys"
                className="font-mono text-code-sm whitespace-nowrap text-foreground"
              >
                {row.keys}
              </code>,
              <span key="action" className="text-muted-foreground">
                {row.action}
              </span>,
            ])}
          />
        </Section>
      ) : null}

      {doc.stylingHooks?.length ? (
        <Section id="styling-hooks" title="Styling hooks">
          <DataTable
            head={["Hook", "Description"]}
            rows={doc.stylingHooks.map((hook) => [
              <code
                key="name"
                className="font-mono text-code-sm text-foreground"
              >
                {hook.name}
              </code>,
              <span key="description" className="text-muted-foreground">
                {hook.description}
              </span>,
            ])}
          />
        </Section>
      ) : null}

      {doc.classNameContract?.length ? (
        <Section id="classname-contract" title="className contract">
          <DataTable
            head={["Part", "className accepts", "Guidance"]}
            rows={doc.classNameContract.map((row) => [
              <code
                key="part"
                className="font-mono text-code-sm text-foreground"
              >
                {row.part}
              </code>,
              <code
                key="accepts"
                className="font-mono text-code-sm text-muted-foreground"
              >
                {row.accepts}
              </code>,
              <span key="guidance" className="text-muted-foreground">
                {row.guidance ?? "—"}
              </span>,
            ])}
          />
        </Section>
      ) : null}

      {doc.accessibility?.length ? (
        <Section id="accessibility" title="Accessibility">
          <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground marker:text-icon">
            {doc.accessibility.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {doc.gotchas?.length ? (
        <Section id="gotchas" title="Gotchas">
          <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground marker:text-icon">
            {doc.gotchas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {doc.patterns?.length ? (
        <Section id="patterns" title="Patterns">
          {doc.patterns.map((pattern, index) => (
            <ExampleBody
              key={pattern.title}
              id={patternIds[index]}
              title={pattern.title}
              description={pattern.description}
              render={pattern.render}
              code={pattern.code}
            />
          ))}
        </Section>
      ) : null}

      <PrevNext
        prev={
          prev
            ? {
                title: prev.title,
                href: `/docs/components/${prev.slug}`,
              }
            : undefined
        }
        next={
          next
            ? {
                title: next.title,
                href: `/docs/components/${next.slug}`,
              }
            : undefined
        }
      />
    </DocsPageShell>
  )
}
