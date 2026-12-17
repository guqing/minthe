import type { ReactNode } from "react"
import { CopyPageButton } from "@/components/copy-page-button"
import { InlineMarkdown } from "@/components/inline-markdown"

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
    <header className="flex flex-col gap-4 max-md:gap-3">
      <div className="flex flex-col gap-2 max-md:gap-3">
        <p className="text-13-regular text-text-main-weak">{eyebrow}</p>
        <div className="flex items-center justify-between gap-4">
          <h1
            id="overview"
            tabIndex={-1}
            className="text-h1 text-text-main-strong focus-visible:outline-hidden"
          >
            {title}
          </h1>
          {copyPage ? (
            <div className="max-md:hidden print:hidden">
              <CopyPageButton
                markdownUrl={copyPage.markdownUrl}
                pageUrl={copyPage.pageUrl}
                title={title}
              />
            </div>
          ) : null}
        </div>
      </div>
      {description ? (
        <div className="folium text-pretty">
          <p><InlineMarkdown text={description} /></p>
        </div>
      ) : null}
      {copyPage ? (
        <div className="pt-2 md:hidden print:hidden">
          <CopyPageButton
            markdownUrl={copyPage.markdownUrl}
            pageUrl={copyPage.pageUrl}
            title={title}
          />
        </div>
      ) : null}
    </header>
  )
}
