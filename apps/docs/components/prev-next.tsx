import Link from "next/link"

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
      className="grid gap-3 border-t border-stroke-main-base pt-6 sm:grid-cols-2 print:hidden"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group flex w-full max-w-[314px] flex-col gap-1 rounded-10 bg-surface-main-surface-1 px-4 py-3 shadow-weak outline-hidden transition-colors hover:bg-hover-base-surface-main-surface-1 focus-visible:shadow-weak-focus"
        >
          <span className="text-13-regular text-text-main-weak">Previous</span>
          <span className="text-15-bold text-text-main-strong">{prev.title}</span>
        </Link>
      ) : (
        <span aria-hidden="true" className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group flex w-full max-w-[314px] flex-col gap-1 justify-self-end rounded-10 bg-surface-main-surface-1 px-4 py-3 text-right shadow-weak outline-hidden transition-colors hover:bg-hover-base-surface-main-surface-1 focus-visible:shadow-weak-focus"
        >
          <span className="text-13-regular text-text-main-weak">Next</span>
          <span className="text-15-bold text-text-main-strong">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  )
}
