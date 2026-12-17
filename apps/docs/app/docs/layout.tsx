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
    <div className="min-h-dvh bg-surface-main-surface-0">
      <SiteHeader navGroups={navGroups} searchEntries={searchEntries} />
      <div className="mx-auto grid max-w-480 grid-cols-[270px_minmax(0,1fr)] max-[1022px]:grid-cols-1 print:grid-cols-1">
        <nav
          aria-label="Docs"
          className="sticky top-14 h-[calc(100dvh-3.5rem)] shadow-[inset_calc(-1*var(--hairline))_0_0_var(--stroke-main-base)] max-[1022px]:hidden print:hidden forced-colors:border-e"
        >
          <div className="relative flex h-full after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] print:h-auto print:max-h-none">
            <div
              data-sidebar-scroll=""
              tabIndex={-1}
              className="min-h-0 flex-1 overflow-auto overscroll-contain scroll-py-14 outline-hidden focus-visible:shadow-focus-ring base-ui-disable-scrollbar"
            >
              <DocsSidebar groups={navGroups} />
            </div>
          </div>
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  )
}
