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
    <>
      <MobileToc items={toc} />
      <div className="grid grid-cols-[minmax(0,1fr)_270px] max-[1324px]:grid-cols-1 print:grid-cols-1">
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto flex w-full max-w-180 min-w-0 flex-col gap-12 ps-(--page-gutter) pe-(--page-gutter-end) pt-14 pb-30 [--page-gutter-end:0px] [--page-gutter:0px] outline-hidden max-[1324px]:pt-10 max-[752px]:max-w-none max-[752px]:[--page-gutter-end:--spacing(4)] max-[752px]:[--page-gutter:--spacing(4)] max-md:pt-8 max-md:pb-16"
        >
          {children}
        </main>
        <TableOfContents items={toc} />
      </div>
    </>
  )
}
