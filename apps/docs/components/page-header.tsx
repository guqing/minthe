import type { ReactNode } from "react"
import { CopyPageButton } from "@/components/copy-page-button"

export function PageHeader({
  eyebrow,
  title,
  description,
  copyPage,
}: {
  eyebrow: string
  title: string
  description?: ReactNode
  copyPage?: {
    markdownUrl: string
    pageUrl: string
  }
}) {
  return (
    <header id="overview" className="flex scroll-mt-20 flex-col gap-3">
      <p className="text-meta-sm text-muted-foreground">{eyebrow}</p>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-title text-foreground">{title}</h1>
        {copyPage ? (
          <CopyPageButton
            markdownUrl={copyPage.markdownUrl}
            pageUrl={copyPage.pageUrl}
            title={title}
          />
        ) : null}
      </div>
      {description ? (
        <p className="max-w-[680px] text-body-lg text-muted-foreground">
          {description}
        </p>
      ) : null}
    </header>
  )
}
