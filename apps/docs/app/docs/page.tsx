import type { CSSProperties } from "react"
import Link from "next/link"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { FoundationContent } from "@/components/foundations/foundation-primitives"
import { Kbd } from "@minthe/ui/kbd"
import { docsHomeSections } from "@/content/page-sections"
import { introductionDescription } from "@/content/reference-content"

function ProseLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-sm text-foreground underline decoration-1 underline-offset-[3px] decoration-border transition-colors outline-none hover:decoration-foreground focus-visible:shadow-focus-ring"
    >
      {children}
    </Link>
  )
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-code-sm text-foreground">
      {children}
    </code>
  )
}

function RouteCard({
  href,
  title,
  description,
  patternId,
  prefix,
  token,
  suffix,
  chars,
}: {
  href: string
  title: string
  description: string
  patternId: string
  prefix?: string
  token: string
  suffix?: string
  chars: number
}) {
  return (
    <li className="relative isolate m-0 flex min-w-0 flex-col overflow-hidden rounded-10 bg-surface-main-surface-1 p-0 shadow-weak transition-[background-color,box-shadow] duration-150 has-[a:focus-visible]:shadow-weak-focus motion-reduce:transition-none print:break-inside-avoid forced-colors:border [@media(hover:hover)]:has-[a:hover]:bg-surface-main-surface-2">
      <div
        aria-hidden="true"
        className="@container relative m-(--hairline) mb-0 h-35.25 shrink-0 overflow-hidden rounded-t-[calc(var(--corner-10)-var(--hairline))] bg-surface-main-surface-0 shadow-[inset_0_calc(var(--hairline)*-1)_0_var(--stroke-main-base)]"
      >
        <svg aria-hidden="true" className="absolute inset-0 size-full" fill="none">
          <defs>
            <pattern
              id={patternId}
              width="47"
              height="47"
              patternUnits="userSpaceOnUse"
            >
              <path
                className="stroke-stroke-main-weak"
                d="M47 0V47M0 47H47"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect fill={`url(#${patternId})`} width="100%" height="100%" />
        </svg>
        <div
          className="absolute start-4 bottom-4 flex items-center font-mono text-[min(15px,calc((100cqi-2rem)/(var(--chars)*0.61)))]/6 font-medium whitespace-pre text-text-main-weak"
          dir="ltr"
          style={{ "--chars": chars } as CSSProperties}
        >
          {prefix ? <span>{prefix}</span> : null}
          <span className="bg-brand-a4 px-px text-text-main-strong">
            {token}
          </span>
          <span className="h-5.5 w-[1.5px] shrink-0 bg-text-main-strong" />
          {suffix ? <span>{suffix}</span> : null}
        </div>
      </div>
      <div className="flex flex-col gap-0.5 px-4 pt-3.5 pb-4">
        <h3 className="m-0 text-15-bold text-text-main-strong">
          <Link
            data-component-item="card-link"
            className="text-inherit no-underline after:absolute after:inset-0 after:rounded-10 focus-visible:outline-hidden"
            href={href}
          >
            {title}
          </Link>
        </h3>
        <p className="m-0 text-14-regular text-text-main-base">{description}</p>
      </div>
    </li>
  )
}

export default function DocsPage() {
  return (
    <DocsPageShell toc={[...docsHomeSections]}>
      <PageHeader
        eyebrow="Get started"
        title="Minthe Design System"
        description={introductionDescription}
        copyPage={{ markdownUrl: "/docs.md", pageUrl: "/docs" }}
      />

      <div className="-mt-6">
        <FoundationContent>
        <p>
          Import a component, pass props such as <Code>variant</Code> or{" "}
          <Code>size</Code>, and it renders with Minthe&apos;s colors, spacing,
          radius, and type in light and dark mode. You write no CSS for a
          button, a dialog, or a table.
        </p>
        <p>
          Base UI handles focus, keyboard, and screen readers, so a Dialog
          traps focus and closes on <Kbd>Esc</Kbd> by itself. For that behavior
          without Minthe&apos;s look, use Base UI directly.
        </p>
        <p>
          The package contains:
        </p>
        <ul>
          <li>Every component, installed from the shadcn registry with its own source file</li>
          <li>
            A Tailwind CSS v4 theme with the color, radius, shadow, and type
            tokens the components use, which your own layout can use too
          </li>
          <li>
            An ESLint plugin whose <Code>minthe/no-restyle</Code> rule catches
            restyled components
          </li>
          <li>
            <Code>createTheme</Code> and <Code>themeToCss</Code>, which build a
            theme in your brand color
          </li>
        </ul>
        <p>
          <ProseLink href="/docs/get-started/how-it-works">How it works</ProseLink>{" "}
          explains how these pieces fit together.{" "}
          <ProseLink href="/docs/get-started/for-agents">For agents</ProseLink>{" "}
          covers the rules and <Code>llms.txt</Code> for coding agents, which
          come from this site, not the package.
        </p>

        <Heading as="h2" id="where-to-go">
          Where to go
        </Heading>
        <div className="not-folium">
          <div className="@container">
            <ul
              role="list"
              className="m-0 grid list-none grid-cols-1 gap-4 p-0 @xl:grid-cols-2"
            >
              <RouteCard
                href="/docs/get-started/install"
                title="Install"
                description="The registry, one CSS import, and the root layout."
                patternId="route-grid-install"
                prefix="pnpm dlx shadcn@latest add "
                token="@minthe/button"
                chars={41}
              />
              <RouteCard
                href="/docs/get-started/for-agents"
                title="For agents"
                description="The rules, the lint plugin, and llms.txt."
                patternId="route-grid-agents"
                prefix="curl "
                token="/llms.txt"
                chars={14}
              />
              <RouteCard
                href="/docs/foundations/color"
                title="Foundations"
                description="Color, type, radius, shadows, and more."
                patternId="route-grid-foundations"
                prefix="bg-"
                token="surface-main-surface-1"
                chars={25}
              />
              <RouteCard
                href="/docs/components/accordion"
                title="Components"
                description="Every component, with props and examples."
                patternId="route-grid-components"
                prefix="<"
                token="DialogContent"
                suffix=" />"
                chars={17}
              />
            </ul>
          </div>
        </div>
        </FoundationContent>
      </div>

      <PrevNext
        next={{ title: "Install", href: "/docs/get-started/install" }}
      />
    </DocsPageShell>
  )
}
