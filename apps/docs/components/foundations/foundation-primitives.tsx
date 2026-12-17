import type { ReactNode } from "react"
import { cn } from "@minthe/ui/cn"
import { Heading } from "@/components/docs-heading"
import { CodeBlock } from "@/components/code-block"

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
  return (
    <p
      className={cn(
        "max-w-[680px] text-body-lg text-muted-foreground",
        className
      )}
    >
      {children}
    </p>
  )
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-code-sm text-foreground">
      {children}
    </code>
  )
}

export function ProseCodeBlock({
  code,
  language = "tsx",
  title,
}: {
  code: string
  language?: string
  title?: string
}) {
  return (
    <CodeBlock
      code={code}
      language={language}
      title={title}
      collapsible={false}
      lineNumbers={false}
      className="max-w-[680px]"
    />
  )
}

export function ProseTable({
  head,
  rows,
  className,
}: {
  head: string[]
  rows: ReactNode[][]
  className?: string
}) {
  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full border-separate border-spacing-0 text-left text-body-lg">
        <thead className="sr-only">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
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
                    "pe-4 pb-3 align-top shadow-[inset_0_var(--hairline)_0_var(--border)] last:pe-0",
                    cellIndex === 0
                      ? "pt-3 text-code-sm font-mono text-foreground"
                      : "pt-3 text-muted-foreground"
                  )}
                >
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

export function ProseTableWithHead({
  head,
  rows,
  className,
}: {
  head: string[]
  rows: ReactNode[][]
  className?: string
}) {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto rounded-lg border border-border bg-card shadow-weak",
        className
      )}
    >
      <table className="w-full text-left text-body">
        <thead className="border-b border-border bg-muted text-meta text-muted-foreground">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-3 py-2 font-normal">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-border first:border-t-0">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={cn(
                    "px-3 py-2.5 align-top",
                    cellIndex === 0 &&
                      "font-mono text-code-sm whitespace-nowrap text-foreground"
                  )}
                >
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
    <div className="flex w-full flex-col gap-1 rounded-lg bg-muted p-1">
      <figure
        aria-label={label}
        className={cn(
          "docs-dot-grid flex min-h-[180px] w-full items-center justify-center overflow-auto rounded-md bg-background p-6 shadow-weak sm:p-8",
          className
        )}
      >
        {children}
      </figure>
    </div>
  )
}
