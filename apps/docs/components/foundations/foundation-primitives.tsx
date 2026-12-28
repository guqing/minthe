import type { CSSProperties, ReactNode } from "react"
import { cn } from "@minthe-ui/ui/cn"
import { Heading } from "@/components/docs-heading"
import { CodeBlock } from "@/components/code-block"
import styles from "@/components/foundations/foundations.module.css"

export function FoundationContent({
  children,
  tone = "base",
  flow = false,
}: {
  children: ReactNode
  tone?: "base" | "weak"
  /** Join the parent's flow (for step columns) instead of adding a block box. */
  flow?: boolean
}) {
  return (
    <div
      className={styles.content}
      style={{
        ...(tone === "weak" ? { color: "var(--text-main-weak)" } : {}),
        ...(flow ? { display: "contents" } : {}),
      }}
    >
      {children}
    </div>
  )
}

export function FoundationSection({
  id,
  title,
  children,
  className,
}: {
  id: string
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn("flex flex-col gap-4", className)}>
      <Heading as="h2" id={id}>
        {title}
      </Heading>
      {children}
    </section>
  )
}

export function SubHeading({
  id,
  children,
}: {
  id: string
  children: ReactNode
}) {
  return (
    <Heading as="h3" id={id}>
      {children}
    </Heading>
  )
}

export function Prose({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <p className={className}>{children}</p>
}

export function InlineCode({ children }: { children: ReactNode }) {
  return <code>{children}</code>
}

export function ProseCodeBlock({
  code,
  language = "tsx",
  title,
  lineNumbers = true,
}: {
  code: string
  language?: string
  title?: string
  lineNumbers?: boolean
}) {
  const isClasses = language === "classes"
  return (
    <CodeBlock
      code={code}
      language={isClasses ? "text" : language}
      title={title}
      collapsible={false}
      lineNumbers={isClasses ? false : lineNumbers}
      showWrapToggle={false}
      className={cn(
        "max-w-full",
        isClasses && "[&_pre]:text-brand-11 [&_pre_span]:text-brand-11"
      )}
    />
  )
}

export function Swatch({
  token,
  className,
  style,
}: {
  token: string
  className?: string
  style?: CSSProperties
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "me-2 inline-block size-4 shrink-0 align-middle rounded-4 forced-color-adjust-none shadow-weak-no-inset print:[print-color-adjust:exact]",
        className
      )}
      style={style ?? { background: `var(--${token})` }}
    />
  )
}

export type TextTableRow = ReactNode[]

/**
 * Markdown wraps class names in backticks, which the reference renders as one
 * inline code chip per token. Foundation tables pass plain strings, so wrap
 * each first-column token here.
 */
function renderTextTableCell(cell: ReactNode, cellIndex: number) {
  if (cellIndex !== 0 || typeof cell !== "string") return cell
  return cell.split(/(\s+)/).map((token, index) => {
    if (!token) return null
    if (/^\s+$/.test(token) || token === "/") return token
    return <code key={index}>{token}</code>
  })
}

export function TextTable({
  caption,
  head,
  rows,
  className,
}: {
  caption?: string
  head: string[]
  rows: TextTableRow[]
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col [&>p]:pb-1.5 [&>p]:text-13-bold [&>p]:text-text-main-base",
        className
      )}
    >
      {caption ? <p>{caption}</p> : null}
      <table
        data-component-item="markdown-table"
        data-variant="text"
        className="block w-full text-14-regular text-text-main-base [--term-width:20.625rem]"
      >
        <thead className="sr-only select-none">
          <tr>
            {head.map((cell) => (
              <th
                key={cell}
                scope="col"
                data-component-item="markdown-table-cell"
                className="text-start font-normal"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block">
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="flex flex-col gap-1 py-3 shadow-[inset_0_var(--hairline)_0_var(--stroke-main-base)] md:grid md:grid-cols-[var(--term-width)_minmax(0,1fr)] md:items-start md:gap-x-4 md:gap-y-1.5 forced-colors:border-t"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  data-component-item="markdown-table-cell"
                  className={cn(
                    "block min-w-0 text-start [&_code]:box-decoration-clone [&_code]:wrap-anywhere [&_code]:whitespace-normal",
                    cellIndex === 1 && "md:col-start-2"
                  )}
                >
                  {renderTextTableCell(cell, cellIndex)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Compatibility alias for the get-started pages. */
export function ProseTable({
  head,
  rows,
  className,
}: {
  head: string[]
  rows: TextTableRow[]
  className?: string
}) {
  return <TextTable head={head} rows={rows} className={className} />
}

/** Compatibility alias for the get-started pages. */
export function ProseTableWithHead({
  head,
  rows,
  className,
}: {
  head: string[]
  rows: TextTableRow[]
  className?: string
}) {
  return <TextTable head={head} rows={rows} className={className} />
}

export type TypeScaleRow = {
  className: string
  use: ReactNode
  size: string
  sample?: ReactNode
  sampleClassName?: string
}

export function TypeScaleTable({
  caption,
  head,
  rows,
  className,
}: {
  caption?: string
  head: string[]
  rows: TypeScaleRow[]
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col [&>p]:pb-1.5 [&>p]:text-13-bold [&>p]:text-text-main-base",
        className
      )}
    >
      {caption ? <p>{caption}</p> : null}
      <div className="-my-1 flex overflow-x-auto py-1 max-xl:-ms-(--page-gutter) max-xl:-me-(--page-gutter-end) xl:-mx-1">
        <div className="grow max-xl:ps-(--page-gutter) max-xl:pe-(--page-gutter-end) xl:px-1">
          <table className="w-full border-separate border-spacing-0 text-14-regular text-text-main-base xl:table-fixed">
            <colgroup>
              <col className="w-[10.375rem] max-md:w-[40%]" />
              <col />
              <col className="w-24" />
            </colgroup>
            <thead className="sr-only select-none">
              <tr>
                {head.map((cell) => (
                  <th key={cell} scope="col" className="text-start font-normal">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  <td className="h-14 pe-4 py-2.5 text-start align-middle shadow-[inset_0_var(--hairline)_0_var(--stroke-main-base)] last:pe-0 forced-colors:border-t">
                    <code>{row.className}</code>
                  </td>
                  <td className="h-14 pe-4 py-2.5 text-start align-middle shadow-[inset_0_var(--hairline)_0_var(--stroke-main-base)] last:pe-0 forced-colors:border-t">
                    <span
                      className={cn(
                        "text-text-main-strong",
                        row.sampleClassName ?? "text-14-regular"
                      )}
                    >
                      {row.sample ?? row.use}
                    </span>
                  </td>
                  <td className="h-14 whitespace-pre pe-4 py-2.5 text-end align-middle font-mono text-[12.5px]/5 text-text-main-weak shadow-[inset_0_var(--hairline)_0_var(--stroke-main-base)] last:pe-0 forced-colors:border-t">
                    {row.size}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export type NumericTableRow = (string | number)[]

export function NumericTable({
  caption,
  head,
  rows,
  className,
}: {
  caption?: string
  head: string[]
  rows: NumericTableRow[]
  className?: string
}) {
  const scroller = (
    <div
      style={!caption ? { marginBlockEnd: "-0.25rem" } : undefined}
      className={cn(
        "-my-1 flex overflow-x-auto py-1 max-xl:-ms-(--page-gutter) max-xl:-me-(--page-gutter-end) xl:-mx-1",
        !caption && className
      )}
    >
      <div className="grow max-xl:ps-(--page-gutter) max-xl:pe-(--page-gutter-end) xl:px-1">
        <table className="w-full border-separate border-spacing-0 text-14-regular text-text-main-base xl:table-fixed">
          <colgroup>
            <col />
            {head.slice(1).map((cell) => (
              <col key={cell} className="w-18 max-md:w-12" />
            ))}
          </colgroup>
          <thead>
            <tr>
              {head.map((cell, index) => (
                <th
                  key={cell}
                  scope="col"
                  className={cn(
                    "h-9 font-normal",
                    index === 0
                      ? "text-start text-13-bold text-text-main-base"
                      : "text-end font-mono text-[12.5px]/5 text-text-main-weak"
                  )}
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={cn(
                      "h-11 py-3 align-middle shadow-[inset_0_var(--hairline)_0_var(--stroke-main-base)] forced-colors:border-t",
                      cellIndex === 0
                        ? "pe-4 text-start text-text-main-strong"
                        : "text-end font-mono text-[12.5px]/5 text-text-main-strong"
                    )}
                  >
                    {cellIndex === 0 ? <code>{cell}</code> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  if (!caption) return scroller

  return (
    <div
      className={cn(
        "flex flex-col [&>p]:pb-1.5 [&>p]:text-13-bold [&>p]:text-text-main-base",
        className
      )}
    >
      <p>{caption}</p>
      {scroller}
    </div>
  )
}

const stageClassName =
  "@container relative z-1 flex items-center-safe justify-center-safe overflow-auto rounded-6 bg-surface-main-surface-0 bg-[radial-gradient(circle,var(--gray-6)_0.75px,transparent_0.75px)] bg-size-[16px_16px] bg-repeat-round p-8 shadow-weak-no-inset after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-(--shadow-part-inset) print:break-inside-avoid print:overflow-visible forced-colors:border"

export function FoundationStage({
  label,
  children,
  className,
  minHeight = "min-h-50",
}: {
  label: string
  children: ReactNode
  className?: string
  minHeight?: string
}) {
  return (
    <div className={cn(styles.stageFrame, "not-folium")} data-markdown-ignore="">
      <figure
        aria-label={label}
        className={cn(stageClassName, minHeight, className)}
        data-stage=""
        data-markdown-ignore=""
      >
        {children}
      </figure>
    </div>
  )
}

/** Compatibility alias while pages migrate to FoundationStage. */
export function PreviewStage({
  label,
  children,
  className,
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <FoundationStage label={label} className={className}>
      {children}
    </FoundationStage>
  )
}
