import type { ReactNode } from "react"
import { cn } from "@minthe-ui/ui/cn"

export function Heading({
  as: Tag = "h2",
  id,
  children,
  className,
}: {
  as?: "h2" | "h3"
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <Tag
      id={id}
      tabIndex={-1}
      className={cn(
        "group/heading focus-visible:outline-hidden",
        Tag === "h2" ? "text-h2" : "text-h3",
        "text-text-main-strong",
        className
      )}
    >
      <a
        href={`#${id}`}
        data-component-item="heading-anchor"
        className="group/anchor rounded-4 text-inherit no-underline focus-visible:shadow-focus-ring focus-visible:outline-hidden"
      >
        {children}
        <span
          aria-hidden="true"
          className="hidden [@media(hover:hover)]:inline"
          data-markdown-ignore=""
        >
          <span className="ms-1.5 inline-flex size-6 items-center justify-center rounded-6 align-middle text-icon-main-weak opacity-0 transition-[opacity,background-color,color] duration-150 group-hover/anchor:opacity-100 group-focus-visible/anchor:opacity-100 hover:bg-surface-hover-base hover:text-icon-main-base motion-reduce:transition-none [&_svg]:size-4">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <path
                d="M13 18L10.914 20.086C10.133 20.867 8.867 20.867 8.086 20.086L3.914 15.914C3.133 15.133 3.133 13.867 3.914 13.086L6 11M11 6L13.086 3.914C13.867 3.133 15.133 3.133 15.914 3.914L20.086 8.085C20.867 8.867 20.867 10.133 20.086 10.914L18 13M9 15L15 9"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </span>
        </span>
      </a>
    </Tag>
  )
}
