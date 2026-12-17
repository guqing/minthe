import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

export type PrevNextItem = {
  title: string
  href: string
}

export function PrevNext({
  prev,
  next,
}: {
  prev?: PrevNextItem
  next?: PrevNextItem
}) {
  return (
    <nav
      aria-label="Pagination"
      className="grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group flex flex-col gap-1 rounded-lg border border-border bg-card px-4 py-3 shadow-weak transition-colors outline-none hover:bg-card-hover focus-visible:shadow-focus-ring"
        >
          <span className="flex items-center gap-1.5 text-meta-sm text-muted-foreground">
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            Previous
          </span>
          <span className="text-label text-foreground group-hover:underline">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex flex-col gap-1 rounded-lg border border-border bg-card px-4 py-3 text-right shadow-weak transition-colors outline-none hover:bg-card-hover focus-visible:shadow-focus-ring sm:col-start-2"
        >
          <span className="flex items-center justify-end gap-1.5 text-meta-sm text-muted-foreground">
            Next
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </span>
          <span className="text-label text-foreground group-hover:underline">
            {next.title}
          </span>
        </Link>
      ) : null}
    </nav>
  )
}
