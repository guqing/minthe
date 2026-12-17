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
      aria-label="Pages"
      className="flex gap-3 max-md:flex-col max-md:gap-2 print:hidden"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="flex w-full max-w-78.5 flex-col gap-0.5 rounded-10 bg-surface-main-surface-1 px-4 py-3 shadow-weak transition-colors duration-150 hover:bg-hover-base-surface-main-surface-1 focus-visible:shadow-weak-focus focus-visible:outline-hidden motion-reduce:transition-none max-md:max-w-none forced-colors:border items-start"
        >
          <span className="text-13-regular/4 text-text-main-weak">Previous</span>
          <span className="text-15-bold/4.5 text-text-main-strong">{prev.title}</span>
        </Link>
      ) : null}
      {next ? (
        <Link
          href={next.href}
          className="flex w-full max-w-78.5 flex-col gap-0.5 rounded-10 bg-surface-main-surface-1 px-4 py-3 shadow-weak transition-colors duration-150 hover:bg-hover-base-surface-main-surface-1 focus-visible:shadow-weak-focus focus-visible:outline-hidden motion-reduce:transition-none max-md:max-w-none forced-colors:border ms-auto items-end"
        >
          <span className="text-13-regular/4 text-text-main-weak">Next</span>
          <span className="text-15-bold/4.5 text-text-main-strong">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  )
}
