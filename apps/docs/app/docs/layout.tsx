import Link from "next/link"
import { DocsSidebar } from "@/components/docs-sidebar"

export default function DocsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mx-auto flex w-full max-w-6xl gap-8 px-6 py-10">
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-10 flex flex-col gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-heading-sm text-foreground"
          >
            <span className="size-2 rounded-full bg-brand" />
            Minthe
          </Link>
          <DocsSidebar />
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
