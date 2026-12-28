import Link from "next/link"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { FoundationContent } from "@/components/foundations/foundation-primitives"
import {
  InlineCode,
  Prose,
} from "@/components/foundations/foundation-primitives"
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
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="agents-follow-the-same-rules">
          Agents follow the same rules
        </Heading>
        <Prose>
          This documentation is published as Markdown and the ESLint plugin
          ships five rules for Minthe components, so an agent can read the same
          docs and run the same checks as you.
        </Prose>
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="import-what-you-use">
          Import what you use
        </Heading>
        <Prose>
          Each component has its own entry point, such as{" "}
          <InlineCode>@minthe-ui/ui/accordion</InlineCode>, so your bundle gets
          only the JavaScript you import.{" "}
          <InlineCode>@minthe-ui/ui/tailwind.css</InlineCode> builds one stylesheet
          with classes for every component. If your app already imports Tailwind,
          use <InlineCode>@minthe-ui/theme/theme.css</InlineCode> with an{" "}
          <InlineCode>@source</InlineCode> rule for{" "}
          <InlineCode>@minthe-ui/ui/dist</InlineCode>. Both setups are shown on{" "}
          <Link
            href="/docs/get-started/install"
            className="rounded-sm text-foreground underline decoration-1 underline-offset-[3px] decoration-border transition-colors outline-none hover:decoration-foreground focus-visible:shadow-focus-ring"
          >
            Install
          </Link>
          .
        </Prose>
      </FoundationContent>

      <PrevNext
        prev={{ title: "Install", href: "/docs/get-started/install" }}
        next={{ title: "For agents", href: "/docs/get-started/for-agents" }}
      />
    </DocsPageShell>
  )
}
