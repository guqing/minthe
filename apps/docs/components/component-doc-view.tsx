import type { ReactNode } from "react"
import type { ComponentDoc, PropRow } from "@/content/component-doc-types"
import { CodeBlock } from "@/components/code-block"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PreviewCard } from "@/components/preview-card"
import { PrevNext } from "@/components/prev-next"
import {
  getComponentDocToc,
  hasLintContract,
} from "@/utils/component-doc-sections"
import { createHeadingIdFactory } from "@/utils/slug"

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
  render?: ReactNode
  code?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-2">
        <Heading as="h3" id={id}>
          {title}
        </Heading>
        {description ? (
          <div className="folium text-pretty">
            <p>{description}</p>
          </div>
        ) : null}
      </div>
      {render ? (
        <PreviewCard code={code} language="tsx" ariaLabel={`${title} demo`}>
          {render}
        </PreviewCard>
      ) : code ? (
        <CodeBlock code={code} language="tsx" className="-m-1 max-w-none" />
      ) : null}
    </div>
  )
}

function ApiField({ prop }: { prop: PropRow }) {
  const required =
    prop.required ?? /必填|required/i.test(prop.description)
  const description = prop.description.replace(/^必填。\s*/, "")
  const hasDefault =
    prop.default !== undefined &&
    prop.default !== "" &&
    prop.default !== "—"

  return (
    <li
      data-component-item="api-field"
      className="m-0 flex min-w-0 list-none flex-col rounded-box-8 p-0 [print-color-adjust:exact] [[data-component-item=api-field]+&]:mt-1.5"
    >
      <div
        data-component-item="api-field-card"
        className="relative flex min-w-0 flex-col overflow-hidden rounded-box-8 bg-surface-main-surface-1 shadow-weak-no-inset after:pointer-events-none after:absolute after:inset-0 after:z-1 after:rounded-box-8 after:shadow-(--shadow-part-inset) print:break-inside-avoid forced-colors:border"
      >
        <div
          data-component-item="api-field-content"
          className="flex min-w-0 flex-col gap-2.5 p-3"
        >
          <div
            data-component-item="api-field-header"
            className="flex min-h-5 min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1"
          >
            <code
              data-component-item="api-field-name"
              className="m-0 min-w-0 bg-transparent p-0 font-mono text-14-mono wrap-anywhere text-text-main-strong"
              dir="ltr"
            >
              {prop.name}
              {required ? (
                <span
                  data-component-item="api-field-required"
                  className="text-text-alert-destructive after:content-['*'/'']"
                >
                  <span className="sr-only select-none">required</span>
                </span>
              ) : null}
            </code>
            <span
              data-component-item="api-field-type"
              className="min-w-0 font-mono text-14-mono wrap-anywhere text-text-main-weak"
              dir="ltr"
            >
              {prop.type}
            </span>
          </div>
          <div
            data-component-item="api-field-description"
            className="min-w-0 wrap-anywhere text-15-regular text-text-main-base"
            dir="auto"
          >
            <span className="folium [--folium-size:1em]">{description}</span>
          </div>
        </div>
        {hasDefault ? (
          <div
            data-component-item="api-field-chin"
            className="flex min-w-0 flex-wrap items-center gap-2 border-t border-stroke-main-base py-2.5 ps-3 pe-2 wrap-anywhere text-15-regular text-text-main-weak"
          >
            <span
              data-component-item="badge"
              className="inline-block w-fit max-w-57.5 items-center justify-center rounded-4 bg-surface-special-gray px-1 py-px align-middle text-13-bold whitespace-nowrap text-text-special-gray"
            >
              <span
                data-component-item="badge-label"
                className="truncate px-0.5"
                dir="auto"
              >
                Default <code className="font-mono">{prop.default}</code>
              </span>
            </span>
          </div>
        ) : null}
      </div>
    </li>
  )
}

function ContractChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1">
      {items.map((item) => (
        <li key={item} className="max-w-full min-w-0">
          <code
            className="box-decoration-clone rounded-4 bg-surface-main-surface-2 px-1 py-[1.5px] font-mono text-13-mono wrap-anywhere text-text-main-strong shadow-[inset_0_0_0_1px_var(--stroke-main-weak)] forced-colors:border"
            dir="ltr"
          >
            {item}
          </code>
        </li>
      ))}
    </ul>
  )
}

function ContractCellContent({
  items,
  fallbackText,
}: {
  items?: string[]
  fallbackText?: string
}) {
  if (items && items.length > 0) {
    return <ContractChips items={items} />
  }
  if (fallbackText) {
    return (
      <span className="text-14-regular text-text-main-base">
        {fallbackText}
      </span>
    )
  }
  return <span className="text-13-regular text-text-main-weak">—</span>
}

type NormalizedContractRow = {
  part: string
  accepts: string[]
  lookWith: string[]
  lookText?: string
}

function normalizeContractRows(doc: ComponentDoc): NormalizedContractRow[] {
  if (doc.lintContract?.rows.length) {
    return doc.lintContract.rows.map((row) => ({
      part: row.part,
      accepts: row.accepts,
      lookWith: row.lookWith,
    }))
  }
  return (doc.classNameContract ?? []).map((row) => ({
    part: row.part,
    accepts: row.accepts
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    lookWith: [],
    lookText: row.guidance?.trim() || undefined,
  }))
}

function LintContractTable({ doc }: { doc: ComponentDoc }) {
  const rows = normalizeContractRows(doc)
  const fromExplicit = Boolean(doc.lintContract?.rows.length)
  const intro = doc.lintContract?.intro
    ? doc.lintContract.intro
    : fromExplicit
      ? null
      : null

  return (
    <section aria-labelledby="lint-contract" className="flex flex-col">
      <Heading as="h2" id="lint-contract">
        Lint contract
      </Heading>
      <div className="mt-3">
        <div className="flex flex-col gap-6">
          {intro ? (
            <div className="folium">
              <p>{intro}</p>
            </div>
          ) : (
            <div className="folium">
              <p>
                Each part checks its <code>className</code> against this table.
                Anything else fails, and the message names what to change.
              </p>
            </div>
          )}
          <table
            aria-labelledby="lint-contract"
            className="w-full border-separate border-spacing-0 text-14-regular text-text-main-base max-md:block md:table-fixed"
          >
            <colgroup>
              <col className="w-30" />
              <col />
              <col className="w-[38%]" />
            </colgroup>
            <thead className="max-md:sr-only max-md:select-none">
              <tr className="text-14-bold text-text-main-strong">
                <th
                  scope="col"
                  className="py-2 pr-3 text-start align-middle shadow-[inset_0_-1px_0_var(--stroke-main-base)] forced-colors:border-b"
                >
                  Part
                </th>
                <th
                  scope="col"
                  className="px-3 py-2 text-start align-middle shadow-[inset_0_-1px_0_var(--stroke-main-base)] forced-colors:border-b"
                >
                  className accepts
                </th>
                <th
                  scope="col"
                  className="py-2 ps-3 text-start align-middle shadow-[inset_0_-1px_0_var(--stroke-main-base)] forced-colors:border-b"
                >
                  Change the look with
                </th>
              </tr>
            </thead>
            <tbody className="max-md:block">
              {rows.map((row) => {
                return (
                  <tr
                    key={row.part}
                    className="max-md:flex max-md:flex-col max-md:gap-3 max-md:py-3 max-md:shadow-[inset_0_-1px_0_var(--stroke-main-weak)] forced-colors:max-md:border-b"
                  >
                    <th
                      scope="row"
                      className="text-start align-baseline max-md:text-14-bold max-md:text-text-main-strong md:py-2 md:pr-3 md:font-normal md:shadow-[inset_0_-1px_0_var(--stroke-main-weak)] forced-colors:md:border-b"
                    >
                      {row.part}
                    </th>
                    <td className="text-start align-baseline max-md:flex max-md:flex-col max-md:gap-1.5 max-md:empty:hidden md:py-2 md:shadow-[inset_0_-1px_0_var(--stroke-main-weak)] md:last:pl-3 md:first-of-type:pl-3 md:first-of-type:pr-3 forced-colors:md:border-b">
                      <span
                        aria-hidden="true"
                        className="text-13-regular text-text-main-weak select-none md:hidden"
                      >
                        className accepts
                      </span>
                      {row.accepts.length > 0 ? (
                        <ContractChips items={row.accepts} />
                      ) : (
                        <span className="text-13-regular text-text-main-weak">
                          —
                        </span>
                      )}
                    </td>
                    <td className="text-start align-baseline max-md:flex max-md:flex-col max-md:gap-1.5 max-md:empty:hidden md:py-2 md:shadow-[inset_0_-1px_0_var(--stroke-main-weak)] md:last:pl-3 md:first-of-type:pl-3 md:first-of-type:pr-3 forced-colors:md:border-b">
                      <span
                        aria-hidden="true"
                        className="text-13-regular text-text-main-weak select-none md:hidden"
                      >
                        Change the look with
                      </span>
                      <ContractCellContent
                        items={row.lookWith}
                        fallbackText={row.lookText}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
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
    nextHeadingId(example.id || example.title)
  )
  const partIds = (doc.props ?? []).map((part) =>
    nextHeadingId(part.part)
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
        <section aria-labelledby="preview">
          <h2 className="sr-only select-none" id="preview">
            Preview
          </h2>
          {doc.playground}
        </section>
      ) : null}

      {doc.examples.length > 0 ? (
        <section aria-labelledby="examples" className="flex flex-col">
          <Heading as="h2" id="examples">
            Examples
          </Heading>
          <div className="mt-4">
            <div className="flex flex-col gap-8">
              {doc.examples.map((example, index) => (
                <ExampleBody
                  key={example.id}
                  id={exampleIds[index] ?? example.id}
                  title={example.title}
                  description={example.description}
                  render={example.render}
                  code={example.code}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {doc.props?.length ? (
        <section aria-labelledby="api" className="flex flex-col">
          <Heading as="h2" id="api">
            API
          </Heading>
          <div className="mt-4">
            <div className="flex flex-col gap-6">
              {doc.props.map((part, partIndex) => (
                <div key={part.part} className="flex flex-col gap-2">
                  <h3
                    id={partIds[partIndex]}
                    className="text-h4 text-text-main-strong"
                  >
                    {part.part}
                  </h3>
                  <ul
                    role="list"
                    data-component-item="api-field-list"
                    className="m-0 flex min-w-0 list-none flex-col gap-1.5 p-0 *:mt-0!"
                  >
                    {part.props.map((prop) => (
                      <ApiField key={prop.name} prop={prop} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {hasLintContract(doc) ? <LintContractTable doc={doc} /> : null}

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
