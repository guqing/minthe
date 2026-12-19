import type { ReactNode } from "react"
import type { ComponentDoc, PropRow } from "@/content/component-doc-types"
import referenceText from "@/content/minthe-page-text.json"
import { CodeBlock } from "@/components/code-block"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { InlineMarkdown } from "@/components/inline-markdown"
import { PageHeader } from "@/components/page-header"
import { PreviewCard } from "@/components/preview-card"
import { PrevNext, type PrevNextItem } from "@/components/prev-next"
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
            <p><InlineMarkdown text={description} /></p>
          </div>
        ) : null}
      </div>
      {render ? (
        <PreviewCard code={code} language="tsx" ariaLabel={`${title} demo`}>
          {render}
        </PreviewCard>
      ) : code ? (
        <CodeBlock code={code} language="tsx" className="-m-1 max-w-none" showCopy={false} />
      ) : null}
    </div>
  )
}

function ApiField({ prop }: { prop: PropRow }) {
  const required =
    prop.required ?? /必填|required/i.test(prop.description)
  const description = prop.description.replace(/^必填。\s*/, "")
  const defaultValue =
    prop.default === undefined
      ? ""
      : String(prop.default).replace(/^Default\s+/, "")
  const hasDefault =
    defaultValue !== "" &&
    prop.default !== "—"
  const badges = prop.badges ?? []
  const badgeClass =
    "inline-block w-fit max-w-57.5 items-center justify-center rounded-4 bg-surface-special-gray px-1 py-px align-middle text-13-bold whitespace-nowrap text-text-special-gray"
  const badgeLabelClass = "inline-block max-w-[min(13.875rem,100%)] truncate px-0.5 align-top"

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
          {description ? (
            <div
              data-component-item="api-field-description"
              className="min-w-0 wrap-anywhere text-15-regular text-text-main-base"
              dir="auto"
            >
              <span className="folium [--folium-size:1em]"><InlineMarkdown text={description} /></span>
            </div>
          ) : null}
        </div>
        {hasDefault ? (
          <div
            data-component-item="api-field-chin"
            className="flex min-w-0 flex-wrap items-center gap-2 border-t border-stroke-main-base py-2.5 ps-3 pe-2 wrap-anywhere text-15-regular text-text-main-weak"
          >
            <span data-component-item="badge" className={badgeClass}>
              <span
                data-component-item="badge-label"
                className={badgeLabelClass}
                dir="auto"
              >
                Default <code className="font-mono">{defaultValue}</code>
              </span>
            </span>
          </div>
        ) : null}
        {badges.length > 0 ? (
          <div
            data-component-item="api-field-chin"
            className="flex min-w-0 flex-wrap items-center gap-2 border-t border-stroke-main-base py-2.5 ps-3 pe-2 wrap-anywhere text-15-regular text-text-main-weak"
          >
            {badges.map((badge) => (
              <span
                key={badge}
                data-component-item="badge"
                className={badgeClass}
              >
                <span
                  data-component-item="badge-label"
                  className={badgeLabelClass}
                  dir="auto"
                >
                  <code className="font-mono">{badge}</code>
                </span>
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </li>
  )
}

function ContractChips({ items }: { items: string[] }) {
  const values = items.filter((item) => item.trim().length > 0)
  if (values.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-1">
      {values.map((item) => (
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
  const intro = doc.lintContract?.intro ?? null

  return (
    <section aria-labelledby="lint-contract" className="flex flex-col">
      <Heading as="h2" id="lint-contract">
        Lint contract
      </Heading>
      <div className="mt-3">
        <div className="flex flex-col gap-6">
          {intro ? (
            <div className="folium">
              <p><InlineMarkdown text={intro} /></p>
            </div>
          ) : (
            <div className="folium">
              <p>
                Each part checks its <code>className</code> against this table.
                Anything else fails, and the message names what to change.
              </p>
            </div>
          )}
          {rows.length > 0 ? (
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
                  className="py-2 pe-3 text-start align-middle shadow-[inset_0_-1px_0_var(--stroke-main-base)] forced-colors:border-b"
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
                      className="text-start align-baseline max-md:text-14-bold max-md:text-text-main-strong md:py-2 md:pe-3 md:font-normal md:shadow-[inset_0_-1px_0_var(--stroke-main-weak)] forced-colors:md:border-b"
                    >
                      {row.part}
                    </th>
                    <td className="text-start align-baseline max-md:flex max-md:flex-col max-md:gap-1.5 max-md:empty:hidden md:py-2 md:shadow-[inset_0_-1px_0_var(--stroke-main-weak)] md:last:ps-3 md:first-of-type:px-3 forced-colors:md:border-b">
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
                    <td className="text-start align-baseline max-md:flex max-md:flex-col max-md:gap-1.5 max-md:empty:hidden md:py-2 md:shadow-[inset_0_-1px_0_var(--stroke-main-weak)] md:last:ps-3 md:first-of-type:px-3 forced-colors:md:border-b">
                      {row.lookWith.some((item) => item.trim().length > 0) ||
                      row.lookText ? (
                        <>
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
                        </>
                      ) : null}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          ) : null}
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
  prev?: PrevNextItem
  next?: PrevNextItem
}) {
  const reference = (
    referenceText as unknown as Record<
      string,
      {
        lead: string
        examples: { id: string | null; title: string; description: string | null }[]
        api: ComponentDoc["props"]
        apiNotes?: (
          | { type: "p"; text: string }
          | {
              type: "table"
              termWidth: string
              head: string[]
              rows: string[][]
            }
        )[]
        hasApi?: boolean
        lint: ComponentDoc["lintContract"]
      }
    >
  )[doc.slug]

  const showApi = reference ? reference.hasApi : Boolean(doc.props?.length)

  const viewDoc: ComponentDoc =
    reference
      ? {
          ...doc,
          description: reference.lead || doc.description,
          examples: doc.examples.map((example, index) => {
            const ref =
              reference.examples.find((item) => item.id === example.id) ??
              reference.examples[index]
            return ref
              ? {
                  ...example,
                  title: ref.title || example.title,
                  description: ref.description ?? example.description,
                }
              : example
          }),
          props: reference.api
            ? reference.api.map((part) => ({
                ...part,
                props: part.props.map((prop) => ({
                  ...prop,
                  default: prop.default ?? undefined,
                })),
              }))
            : doc.props,
          lintContract: reference.lint ?? doc.lintContract,
        }
      : doc

  const toc = getComponentDocToc(viewDoc, showApi)
  const nextHeadingId = createHeadingIdFactory(toc.map((item) => item.id))
  const exampleIds = viewDoc.examples.map((example) =>
    nextHeadingId(example.id || example.title)
  )
  const partIds = (viewDoc.props ?? []).map((part) =>
    nextHeadingId(part.part)
  )

  return (
    <DocsPageShell toc={toc}>
      <PageHeader
        eyebrow={doc.group}
        title={doc.title}
        description={viewDoc.description}
        copyPage={{
          markdownUrl: `/docs/components/${doc.slug}.md`,
          pageUrl: `/docs/components/${doc.slug}`,
        }}
      />

      {viewDoc.playground ? (
        <section aria-labelledby="preview">
          <h2 className="sr-only select-none" id="preview">
            Preview
          </h2>
          {viewDoc.playground}
        </section>
      ) : null}

      {viewDoc.examples.length > 0 ? (
        <section aria-labelledby="examples" className="flex flex-col">
          <Heading as="h2" id="examples">
            Examples
          </Heading>
          <div className="mt-4">
            <div className="flex flex-col gap-8">
              {viewDoc.examples.map((example, index) => (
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

      {showApi ? (
        <section aria-labelledby="api" className="flex flex-col">
          <Heading as="h2" id="api">
            API
          </Heading>
          <div className="mt-4">
            <div className="flex flex-col gap-6">
              {(viewDoc.props ?? []).map((part, partIndex) => (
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
              {reference?.apiNotes?.map((note, noteIndex) =>
                note.type === "p" ? (
                  <div className="folium" key={noteIndex}>
                    <p>
                      <InlineMarkdown text={note.text} />
                    </p>
                  </div>
                ) : (
                  <div key={noteIndex}>
                    <table
                      data-component-item="markdown-table"
                      data-variant="text"
                      className="block w-full text-14-regular text-text-main-base [&_code]:text-[0.8667em]"
                    >
                      <thead className="sr-only select-none">
                        <tr>
                          {note.head.map((cell) => (
                            <th
                              key={cell}
                              scope="col"
                              className="text-start font-normal"
                            >
                              <InlineMarkdown text={cell} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="block">
                        {note.rows.map((row, rowIndex) => {
                          const labels = note.head.map((head) =>
                            head.replace(/`/g, "").trim()
                          )
                          return (
                            <tr
                              key={rowIndex}
                              className="flex flex-col gap-1 py-3 shadow-[inset_0_var(--hairline)_0_var(--stroke-main-base)] md:grid md:items-start md:gap-x-4 md:gap-y-1.5"
                              style={{
                                gridTemplateColumns: `${note.termWidth} minmax(0,1fr)`,
                              }}
                            >
                              <td
                                className="block min-w-0 text-start [&_code]:box-decoration-clone [&_code]:wrap-anywhere [&_code]:whitespace-normal"
                                style={
                                  row.length > 2
                                    ? { gridRow: `span ${row.length - 1}` }
                                    : undefined
                                }
                              >
                                <InlineMarkdown text={row[0] ?? ""} />
                              </td>
                              {row.slice(1).map((cell, cellIndex) => {
                                const label = labels[cellIndex + 1]
                                const hasLabel =
                                  Boolean(label) && cell.startsWith(label)
                                return (
                                  <td
                                    key={cellIndex}
                                    className="block min-w-0 text-start [&_code]:box-decoration-clone [&_code]:wrap-anywhere [&_code]:whitespace-normal md:col-start-2"
                                  >
                                    {hasLabel ? (
                                      <span className="md:grid md:grid-cols-[6.5rem_minmax(0,1fr)] md:items-baseline md:gap-x-2">
                                        <span
                                          aria-hidden="true"
                                          className="me-2 text-13-regular text-text-main-weak select-none md:me-0"
                                        >
                                          {label}
                                        </span>
                                        <span className="min-w-0">
                                          <InlineMarkdown
                                            text={cell
                                              .slice(label.length)
                                              .trimStart()}
                                          />
                                        </span>
                                      </span>
                                    ) : (
                                      <span className="min-w-0">
                                        <InlineMarkdown text={cell} />
                                      </span>
                                    )}
                                  </td>
                                )
                              })}
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      ) : null}

      {hasLintContract(viewDoc) ? <LintContractTable doc={viewDoc} /> : null}

      <PrevNext prev={prev} next={next} />
    </DocsPageShell>
  )
}
