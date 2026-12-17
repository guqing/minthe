import { DocsFooter } from "@/components/docs-footer"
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
    <>
      <SiteHeader navGroups={navGroups} searchEntries={searchEntries} />
      <div className="mx-auto grid max-w-480 grid-cols-[270px_minmax(0,1fr)] max-[1022px]:grid-cols-1 print:grid-cols-1">
        <nav
          aria-label="Docs"
          className="sticky top-14 h-[calc(100dvh-3.5rem)] shadow-[inset_calc(-1*var(--hairline))_0_0_var(--stroke-main-base)] max-[1022px]:hidden rtl:shadow-[inset_var(--hairline)_0_0_var(--stroke-main-base)] print:hidden forced-colors:border-e"
        >
          <div
            role="presentation"
            data-component-item="scroll-area"
            className="relative flex h-full after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] print:h-auto print:max-h-none"
          >
            <div
              data-sidebar-scroll=""
              data-component-item="scroll-area-viewport"
              tabIndex={-1}
              style={{ overflow: "scroll" }}
              className="min-h-0 flex-1 overflow-auto overscroll-contain scroll-py-14 outline-hidden focus-visible:shadow-focus-ring print:overflow-visible forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 base-ui-disable-scrollbar"
            >
              <div
                role="presentation"
                data-component-item="scroll-area-content"
                className="flex w-full min-w-0 flex-col [&.flex-row]:min-w-fit [&.grid]:min-w-fit px-2 py-7"
              >
                <DocsSidebar groups={navGroups} />
              </div>
            </div>
          </div>
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
      <DocsFooter />
    </>
  )
}
