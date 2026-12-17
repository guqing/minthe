import type { ReactNode } from "react"
import { MobileToc, TableOfContents } from "@/components/table-of-contents"
import type { TocItem } from "@/utils/component-doc-sections"

export function DocsPageShell({
  toc,
  children,
}: {
  toc: TocItem[]
  children: ReactNode
}) {
  return (
    <div className="mx-auto flex w-full max-w-[1120px] gap-10 px-6 py-8 lg:px-8">
      <main className="flex min-w-0 max-w-[720px] flex-1 flex-col gap-10 pb-24">
        <MobileToc items={toc} />
        {children}
      </main>
      <TableOfContents items={toc} />
    </div>
  )
}
