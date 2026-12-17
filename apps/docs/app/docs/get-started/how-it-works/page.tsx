import Link from "next/link"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { FoundationContent } from "@/components/foundations/foundation-primitives"
import {
  InlineCode,
  Prose,
  ProseCodeBlock,
} from "@/components/foundations/foundation-primitives"
import { brandThemeCode } from "@/content/get-started-content"
import { howItWorksSections } from "@/content/page-sections"
import { howItWorksDescription } from "@/content/reference-content"

export const metadata = {
  title: "How it works — Minthe",
  description: howItWorksDescription,
}

export default function HowItWorksPage() {
  return (
    <DocsPageShell toc={[...howItWorksSections]}>
      <PageHeader
        eyebrow="Get started"
        title="How it works"
        description={howItWorksDescription}
        copyPage={{
          markdownUrl: "/docs/get-started/how-it-works.md",
          pageUrl: "/docs/get-started/how-it-works",
        }}
      />

      <FoundationContent>
        <Heading as="h2" id="layout-is-yours">
          Layout is yours
        </Heading>
        <Prose>
          On a component, <InlineCode>className</InlineCode> takes width,
          margins, and position. Padding, color, or radius classes fail the{" "}
          <InlineCode>minthe/no-restyle</InlineCode> rule, and the error names
          exactly what that part accepts.
        </Prose>
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="your-brand-is-a-theme">
          Your brand is a theme
        </Heading>
        <Prose>
          To change the brand color, build a theme with{" "}
          <InlineCode>createTheme</InlineCode> and write it out with{" "}
          <InlineCode>themeToCss</InlineCode>. You never override a
          component&apos;s classes to do it.
        </Prose>
        <ProseCodeBlock code={brandThemeCode} language="tsx" title="theme.ts" />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="agents-follow-the-same-rules">
          Agents follow the same rules
        </Heading>
        <Prose>
          <InlineCode>AGENTS.md</InlineCode> and the agent docs teach coding
          agents the rules, read the component docs from this site, and review
          the result. Agents run the same lint, so their code passes the same
          checks as yours.
        </Prose>
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="import-what-you-use">
          Import what you use
        </Heading>
        <Prose>
          Each component is its own registry item, such as{" "}
          <InlineCode>@minthe/accordion</InlineCode>, so you install and import
          only what you use.{" "}
          <InlineCode>@minthe/theme/index.css</InlineCode> builds one stylesheet
          with the tokens for every component, while the component source lives
          in your project after install. See{" "}
          <Link
            href="/docs/get-started/install"
            className="rounded-sm text-foreground underline decoration-1 underline-offset-[3px] decoration-border transition-colors outline-none hover:decoration-foreground focus-visible:shadow-focus-ring"
          >
            Install
          </Link>{" "}
          for the full setup.
        </Prose>
      </FoundationContent>

      <PrevNext
        prev={{ title: "Install", href: "/docs/get-started/install" }}
        next={{ title: "For agents", href: "/docs/get-started/for-agents" }}
      />
    </DocsPageShell>
  )
}
