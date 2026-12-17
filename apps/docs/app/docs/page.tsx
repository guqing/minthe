import Link from "next/link"
import { Bot, Palette, Puzzle, Terminal } from "lucide-react"
import {
  Card,
  CardDescription,
  CardMedia,
  CardTitle,
} from "@minthe/ui/card"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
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

function WhereToGoCard({
  href,
  title,
  description,
  icon,
  visual,
}: {
  href: string
  title: string
  description: string
  icon: React.ReactNode
  visual: React.ReactNode
}) {
  return (
    <Card className="gap-3">
      <CardMedia className="flex h-24 items-center justify-center p-4">
        {visual}
      </CardMedia>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-icon [&_svg]:size-3.5">
            {icon}
          </span>
          <CardTitle href={href} stretched>
            {title}
          </CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </div>
    </Card>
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

      <section className="flex flex-col gap-4">
        <p className="max-w-[680px] text-body-lg text-muted-foreground">
          Import a component, pass props such as <Code>variant</Code> or{" "}
          <Code>size</Code>, and it renders with Mentha&apos;s colors, spacing,
          radius, and type in light and dark mode. You write no CSS for a
          button, a dialog, or a table.
        </p>
        <p className="max-w-[680px] text-body-lg text-muted-foreground">
          Base UI handles focus, keyboard, and screen readers, so a Dialog
          traps focus and closes on Esc by itself. For that behavior without
          Mentha&apos;s look, use Base UI directly.
        </p>
        <p className="max-w-[680px] text-body-lg text-muted-foreground">
          The package contains:
        </p>
        <ul className="flex max-w-[680px] list-disc flex-col gap-2 pl-5 text-body-lg text-muted-foreground marker:text-icon">
          <li>Every component, installed from the shadcn registry with its own source file</li>
          <li>
            A Tailwind CSS v4 theme with the color, radius, shadow, and type
            tokens the components use, which your own layout can use too
          </li>
          <li>
            An ESLint preset whose <Code>minthe/no-restyle</Code> rule catches
            restyled components
          </li>
          <li>
            <Code>createTheme</Code> and <Code>themeToCss</Code>, which build a
            theme in your brand color
          </li>
        </ul>
        <p className="max-w-[680px] text-body-lg text-muted-foreground">
          <ProseLink href="/docs/get-started/how-it-works">How it works</ProseLink>{" "}
          explains how these pieces fit together.{" "}
          <ProseLink href="/docs/get-started/for-agents">For agents</ProseLink>{" "}
          covers the rules and <Code>llms.txt</Code> for coding agents, which
          come from this site, not the package.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <Heading as="h2" id="where-to-go">
          Where to go
        </Heading>
        <div className="grid gap-3 sm:grid-cols-2">
          <WhereToGoCard
            href="/docs/get-started/install"
            title="Install"
            description="The registry, one CSS import, and the root layout."
            icon={<Terminal />}
            visual={
              <code className="rounded-md bg-card px-2.5 py-1.5 font-mono text-code-sm text-foreground shadow-weak">
                pnpm dlx shadcn add @minthe/button
              </code>
            }
          />
          <WhereToGoCard
            href="/docs/get-started/for-agents"
            title="For agents"
            description="The rules, the lint preset, and llms.txt."
            icon={<Bot />}
            visual={
              <span className="flex items-center gap-2 font-mono text-code-sm text-foreground">
                <span className="rounded-md bg-card px-2 py-1 shadow-weak">
                  /llms.txt
                </span>
                <span className="rounded-md bg-card px-2 py-1 shadow-weak">
                  AGENTS.md
                </span>
              </span>
            }
          />
          <WhereToGoCard
            href="/docs/foundations/color"
            title="Foundations"
            description="Color, type, radius, shadows, and more."
            icon={<Palette />}
            visual={
              <span className="flex items-center gap-1.5">
                <span className="size-7 rounded-md border border-border bg-background" />
                <span className="size-7 rounded-md border border-border bg-card" />
                <span className="size-7 rounded-md border border-border bg-muted" />
                <span className="size-7 rounded-md border border-border bg-brand" />
              </span>
            }
          />
          <WhereToGoCard
            href="/docs/components/accordion"
            title="Components"
            description="Every component, with props and examples."
            icon={<Puzzle />}
            visual={
              <code className="rounded-md bg-card px-2.5 py-1.5 font-mono text-code-sm text-foreground shadow-weak">
                {'<Dialog />'}
              </code>
            }
          />
        </div>
      </section>

      <PrevNext
        next={{ title: "Install", href: "/docs/get-started/install" }}
      />
    </DocsPageShell>
  )
}
