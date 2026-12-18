import Link from "next/link"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { FoundationContent } from "@/components/foundations/foundation-primitives"
import { CodeBlock } from "@/components/code-block"
import {
  InlineCode,
  Prose,
  ProseCodeBlock,
  ProseTableWithHead,
} from "@/components/foundations/foundation-primitives"
import {
  installAddCommands,
  installCnCode,
  installCssCode,
  installFontCode,
  installFontCommand,
  installImportCode,
  installLayoutCode,
  installPitfalls,
  installRegistryCommands,
  rootLayoutParts,
  themeDirectionRows,
} from "@/content/get-started-content"
import { installSections } from "@/content/page-sections"
import { installDescription } from "@/content/reference-content"
import {
  Steps,
  StepsContent,
  StepsIndicator,
  StepsItem,
  StepsTitle,
} from "@minthe/ui/steps"

export const metadata = {
  title: "Install — Minthe",
  description: installDescription,
}

/** Markdown backticks the setting, not the sentence around it. */
function pitfallSetting(setting: string) {
  if (setting === "No Preflight") return <span>{setting}</span>
  const [token, ...rest] = setting.split(" ")
  if (rest.length === 0) return <InlineCode>{setting}</InlineCode>
  return (
    <>
      <InlineCode>{token}</InlineCode> {rest.join(" ")}
    </>
  )
}

export default function InstallPage() {
  return (
    <DocsPageShell toc={[...installSections]}>
      <PageHeader
        eyebrow="Get started"
        title="Install"
        description={installDescription}
        copyPage={{
          markdownUrl: "/docs/get-started/install.md",
          pageUrl: "/docs/get-started/install",
        }}
      />

      <Steps className="leading-[1.7333]">
        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>
              <Heading as="h2" id="install-the-package">
                Install the package
              </Heading>
            </StepsTitle>
            <FoundationContent tone="weak" flow>
            <Prose>
              Minthe is distributed through a shadcn registry. Register the{" "}
              <InlineCode>@minthe</InlineCode> namespace once with your shadcn
              setup. In local development the domain is{" "}
              <InlineCode>http://localhost:3000</InlineCode>.
            </Prose>
            <CodeBlock
              tabs={[...installRegistryCommands]}
              language="bash"
              collapsible={false}
              lineNumbers={false}
            />
            <Prose>
              Then add a component. Its source is copied into your project, so
              there is no runtime package to import.
            </Prose>
            <CodeBlock
              tabs={[...installAddCommands]}
              language="bash"
              collapsible={false}
              lineNumbers={false}
            />
          </FoundationContent>
          </StepsContent>
        </StepsItem>

        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>
              <Heading as="h2" id="add-the-css">
                Add the CSS
              </Heading>
            </StepsTitle>
            <FoundationContent tone="weak" flow>
            <Prose>
              The theme entry includes Tailwind and Minthe&apos;s tokens. Import it
              once in your global stylesheet, then enable the class-based dark
              variant.
            </Prose>
            <ProseCodeBlock
              code={installCssCode}
              language="css"
              title="globals.css"
            />
          </FoundationContent>
          </StepsContent>
        </StepsItem>

        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>
              <Heading as="h2" id="load-the-fonts">
                Load the fonts
              </Heading>
            </StepsTitle>
            <FoundationContent tone="weak" flow>
            <Prose>
              Minthe ships no font files. The theme imports Inter and Paper Mono
              from <InlineCode>@fontsource-variable</InlineCode> and exposes
              them as <InlineCode>--font-inter</InlineCode> and{" "}
              <InlineCode>--font-paper-mono</InlineCode>. Install the two
              packages once:
            </Prose>
            <ProseCodeBlock
              code={installFontCommand}
              language="bash"
              title="Terminal"
            />
            <Prose>
              Or load the same two variables yourself with{" "}
              <InlineCode>next/font</InlineCode> and set them on{" "}
              <InlineCode>&lt;html&gt;</InlineCode>:
            </Prose>
            <ProseCodeBlock
              code={installFontCode}
              language="tsx"
              title="layout.tsx"
            />
          </FoundationContent>
          </StepsContent>
        </StepsItem>

        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>
              <Heading as="h2" id="add-the-root-layout">
                Add the root layout
              </Heading>
            </StepsTitle>
            <FoundationContent tone="weak" flow>
            <Prose>
              A small theme script runs before the first paint, one toast
              provider serves the whole app, and a single tooltip provider
              shares its open delay.
            </Prose>
            <CodeBlock
              code={installLayoutCode}
              language="tsx"
              title="layout.tsx"
              maxLines={10}
            />
          </FoundationContent>
          </StepsContent>
        </StepsItem>

        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>
              <Heading as="h2" id="use-minthes-cn">
                Use Minthe&apos;s cn
              </Heading>
            </StepsTitle>
            <FoundationContent tone="weak" flow>
            <Prose>
              A standard <InlineCode>cn</InlineCode> built on{" "}
              <InlineCode>clsx</InlineCode> and{" "}
              <InlineCode>tailwind-merge</InlineCode> can mistake token classes
              such as <InlineCode>text-body</InlineCode> for color utilities and
              drop them. The registry installs a preconfigured version in{" "}
              <InlineCode>lib/cn.ts</InlineCode>. Re-export it instead of writing
              your own, so shadcn imports from the usual path:
            </Prose>
            <ProseCodeBlock code={installCnCode} language="ts" title="lib/utils.ts" />
          </FoundationContent>
          </StepsContent>
        </StepsItem>
      </Steps>

      <FoundationContent>
        <Heading as="h2" id="import">
          Import
        </Heading>
        <Prose>
          Import each component from the copied source path so your bundle gets
          only what you use. Inside the Minthe workspace, use{" "}
          <InlineCode>@minthe/ui/&lt;name&gt;</InlineCode> instead.
        </Prose>
        <ProseCodeBlock
          code={installImportCode}
          language="tsx"
          title="app/page.tsx"
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="pitfalls">
          Pitfalls
        </Heading>
        <Prose>Each of these fails silently, with nothing in the console.</Prose>
        <ProseTableWithHead
          head={["Setting", "What goes wrong"]}
          rows={installPitfalls.map(([setting, problem]) => [
            pitfallSetting(setting),
            problem,
          ])}
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="root-layout-parts">
          Root layout parts
        </Heading>
        <Prose>
          <InlineCode>DirectionProvider</InlineCode> is not in the snippet above.
          Add it when the app supports right-to-left layouts.
        </Prose>
        <ProseTableWithHead
          head={["Part", "What it does"]}
          rows={rootLayoutParts.map(([part, description]) => [
            <code key={part} className="font-mono text-code-sm">
              {part}
            </code>,
            description,
          ])}
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="theme-and-direction">
          Theme and direction
        </Heading>
        <Prose>
          Set these once, on <InlineCode>&lt;html&gt;</InlineCode>.
        </Prose>
        <ProseTableWithHead
          head={["Setting", "Effect"]}
          rows={themeDirectionRows.map(([setting, effect]) => [
            <code key={setting} className="font-mono text-code-sm">
              {setting}
            </code>,
            effect,
          ])}
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="versioning">
          Versioning
        </Heading>
        <Prose>
          Minthe is distributed as source through the registry. Pin the registry
          URL or commit the installed component files: updating the library does
          not overwrite code you copied. See{" "}
          <Link
            href="/docs/get-started/for-agents"
            className="rounded-sm text-foreground underline decoration-1 underline-offset-[3px] decoration-border transition-colors outline-none hover:decoration-foreground focus-visible:shadow-focus-ring"
          >
            For agents
          </Link>{" "}
          for the rules that keep installed code compatible.
        </Prose>
      </FoundationContent>

      <PrevNext
        prev={{ title: "Introduction", href: "/docs" }}
        next={{ title: "How it works", href: "/docs/get-started/how-it-works" }}
      />
    </DocsPageShell>
  )
}
