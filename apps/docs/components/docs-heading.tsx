import type { ReactNode } from "react"
import { Link2 } from "lucide-react"
import { cn } from "@minthe/ui/cn"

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
      className={cn(
        "group scroll-mt-20 flex scroll-mt-20 items-center gap-1.5",
        Tag === "h2" ? "text-heading" : "text-subheading",
        className
      )}
    >
      <span>{children}</span>
      <a
        href={`#${id}`}
        aria-label="Link to section"
        data-component-item="heading-anchor"
        className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-icon opacity-0 outline-none transition-opacity hover:bg-accent hover:text-foreground focus-visible:opacity-100 focus-visible:shadow-focus-ring group-hover:opacity-100"
      >
        <Link2 aria-hidden="true" className="size-4" />
      </a>
    </Tag>
  )
}
