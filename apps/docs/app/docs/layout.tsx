import { DocsSidebar } from "@/components/docs-sidebar"
import { SiteHeader } from "@/components/site-header"
import { getDocsNav } from "@/content/docs-nav"
import { buildSearchIndex } from "@/content/search-index"

export default function DocsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const navGroups = getDocsNav()
  const searchEntries = buildSearchIndex()

  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader navGroups={navGroups} searchEntries={searchEntries} />
      <div className="mx-auto flex w-full max-w-[1920px]">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-[270px] shrink-0 overflow-y-auto border-r border-border min-[1022px]:block">
          <DocsSidebar groups={navGroups} />
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
