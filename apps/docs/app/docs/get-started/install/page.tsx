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
  installCnCode,
  installCssTabs,
  installImportCode,
  installLayoutCode,
  installPackageCommands,
  installPitfalls,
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
} from "@minthe-ui/ui/steps"

export const metadata = {
  title: "Install — Minthe",
  description: installDescription,
}

function richText(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, index) =>
    part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
      <InlineCode key={index}>{part.slice(1, -1)}</InlineCode>
    ) : (
      part
    )
  )
}

function pitfallSetting(setting: string) {
  if (setting.startsWith("@") || setting.endsWith("()")) {
    return <InlineCode>{setting}</InlineCode>
  }
  return <span>{setting}</span>
}

function codeCell(value: string) {
  return (
    <code key={value} className="font-mono text-code-sm">
      {value}
    </code>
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
                Install <InlineCode>@minthe-ui/ui</InlineCode>. It brings{" "}
                <InlineCode>@minthe-ui/theme</InlineCode> and the component
                dependencies with it.
              </Prose>
              <CodeBlock
                tabs={[...installPackageCommands]}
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
                The JavaScript imports no CSS. Pick an entry and add it to your
                global stylesheet. The one-line entry loads Tailwind CSS, the
                Minthe theme, the Inter and Paper Mono fonts, and a source hint
                for the component classes. With your own Tailwind entry, import{" "}
                <InlineCode>@minthe-ui/theme/theme.css</InlineCode> and add an{" "}
                <InlineCode>@source</InlineCode> rule for{" "}
                <InlineCode>@minthe-ui/ui/dist</InlineCode>; adjust the relative
                path to your stylesheet.
              </Prose>
              <CodeBlock
                tabs={[...installCssTabs]}
                language="css"
                collapsible={false}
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
                <InlineCode>KbdPlatformScript</InlineCode> runs before the first
                paint. Add <InlineCode>TooltipProvider</InlineCode> when you
                use Tooltip, and mount one <InlineCode>Toaster</InlineCode>{" "}
                when you call <InlineCode>toast()</InlineCode>.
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
                <InlineCode>tailwind-merge</InlineCode> mistakes token classes
                such as <InlineCode>text-14-regular</InlineCode> for colors and
                drops them. Re-export Minthe&apos;s instead.
              </Prose>
              <ProseCodeBlock
                code={installCnCode}
                language="ts"
                title="lib/cn.ts"
              />
            </FoundationContent>
          </StepsContent>
        </StepsItem>
      </Steps>

      <FoundationContent>
        <Heading as="h2" id="import">
          Import
        </Heading>
        <Prose>
          Import each component from its own path, so your bundle gets only what
          you use.
        </Prose>
        <ProseCodeBlock
          code={installImportCode}
          language="tsx"
          title="page.tsx"
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="pitfalls">
          Pitfalls
        </Heading>
        <Prose>
          These setup mistakes fail silently, with nothing in the console.
        </Prose>
        <ProseTableWithHead
          head={["Setting", "What goes wrong"]}
          rows={installPitfalls.map(([setting, problem]) => [
            pitfallSetting(setting),
            richText(problem),
          ])}
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="root-layout-parts">
          Root layout parts
        </Heading>
        <Prose>
          Add <InlineCode>TooltipProvider</InlineCode> only if you use Tooltip,
          and <InlineCode>Toaster</InlineCode> only if you call{" "}
          <InlineCode>toast()</InlineCode>.
        </Prose>
        <ProseTableWithHead
          head={["Part", "What it does"]}
          rows={rootLayoutParts.map(([part, description]) => [
            codeCell(part),
            richText(description.replace("<kbd>⌘K</kbd>", "⌘K")),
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
            codeCell(setting),
            richText(effect),
          ])}
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="versioning">
          Versioning
        </Heading>
        <Prose>
          Minthe is pre-1.0. Pin the exact version you test against; releases
          may rename props.
        </Prose>
      </FoundationContent>

      <PrevNext
        prev={{ title: "Introduction", href: "/docs" }}
        next={{ title: "How it works", href: "/docs/get-started/how-it-works" }}
      />
    </DocsPageShell>
  )
}
