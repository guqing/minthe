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
  agentClientTabs,
  agentNetworkRows,
  agentsLintConfig,
  agentsMdSnippet,
  refusedClassSteps,
  thisSiteRows,
} from "@/content/get-started-content"
import { forAgentsSections } from "@/content/page-sections"
import { forAgentsDescription } from "@/content/reference-content"
import {
  Steps,
  StepsContent,
  StepsIndicator,
  StepsItem,
} from "@minthe/ui/steps"

const agentLintRows: [string, string][] = [
  ["minthe/no-restyle", "A visual class the part does not accept; the error names the classes it does accept"],
  ["minthe/icon-button-needs-label", "An icon-only Button without aria-label or aria-labelledby"],
  ["minthe/no-onclick-navigation", "A Button whose onClick only navigates, which should render as a link"],
  ["minthe/no-loading-and-disabled", "loading and disabled on the same Button, or fed by the same flag"],
  ["minthe/no-list-child-spacing", "A margin on a child of a Menu, Context menu, Select, or Combobox row or trigger, which breaks the columns"],
]

export const metadata = {
  title: "For agents — Minthe",
  description: forAgentsDescription,
}

export default function ForAgentsPage() {
  return (
    <DocsPageShell toc={[...forAgentsSections]}>
      <PageHeader
        eyebrow="Get started"
        title="For agents"
        description={forAgentsDescription}
        copyPage={{
          markdownUrl: "/docs/get-started/for-agents.md",
          pageUrl: "/docs/get-started/for-agents",
        }}
      />

      <Steps>
        <StepsItem>
          <StepsIndicator className="size-5 rounded-3 border-0 bg-surface-special-gray text-13-bold text-text-special-gray" />
          <StepsContent className="gap-0">
            <FoundationContent>
            <Heading as="h2" id="add-one-line-to-agents-md">
              Add one line to AGENTS.md
            </Heading>
            <Prose>
              Agents read <InlineCode>AGENTS.md</InlineCode> on every task, so
              the note makes them open the rules and the agent docs before they
              write UI.
            </Prose>
            <ProseCodeBlock
              code={agentsMdSnippet}
              language="md"
              title="AGENTS.md"
            />
            <Prose>
              The repository rules list the component boundaries: component
              source lives in <InlineCode>packages/ui</InlineCode>, only
              packages/ui imports Base UI, only semantic tokens are allowed, and{" "}
              <InlineCode>className</InlineCode> accepts layout classes only.
              The full list is in{" "}
              <code className="font-mono text-code-sm text-foreground">
                AGENTS.md
              </code>
              .
            </Prose>
          </FoundationContent>
          </StepsContent>
        </StepsItem>

        <StepsItem>
          <StepsIndicator className="size-5 rounded-3 border-0 bg-surface-special-gray text-13-bold text-text-special-gray" />
          <StepsContent className="gap-0">
            <FoundationContent>
            <Heading as="h2" id="load-the-docs">
              Load the docs
            </Heading>
            <Prose>
              Every page is also plain Markdown, so an agent can read the docs
              without a browser. Allow the docs domain in your agent&apos;s
              configuration:
            </Prose>
            <CodeBlock
              tabs={[...agentClientTabs]}
              language="json"
              collapsible={false}
              lineNumbers={false}
            />
          </FoundationContent>
          </StepsContent>
        </StepsItem>

        <StepsItem>
          <StepsIndicator className="size-5 rounded-3 border-0 bg-surface-special-gray text-13-bold text-text-special-gray" />
          <StepsContent className="gap-0">
            <FoundationContent>
            <Heading as="h2" id="turn-on-the-lint">
              Turn on the lint
            </Heading>
            <Prose>
              Add <InlineCode>@minthe/eslint-plugin</InlineCode> to your flat
              config and turn on the five rules. Each error names what the part
              accepts, so the agent can fix its own code.
            </Prose>
            <ProseCodeBlock
              code={agentsLintConfig}
              language="ts"
              title="eslint.config.mjs"
            />
          </FoundationContent>
          </StepsContent>
        </StepsItem>
      </Steps>

      <FoundationContent>
        <Heading as="h2" id="how-the-docs-stay-current">
          How the docs stay current
        </Heading>
        <Prose>
          The docs site is the source of truth. It holds the rules and a page
          for each component; the agent fetches the page it needs, so a docs
          fix reaches every project on its next task. Nobody reinstalls
          anything.
        </Prose>
        <ul className="flex max-w-[680px] list-disc flex-col gap-2 pl-5 text-body-lg text-muted-foreground marker:text-icon">
          <li>
            The agent fetches pages with <InlineCode>curl</InlineCode> from{" "}
            <InlineCode>/docs/&lt;page&gt;.md</InlineCode>. A browsing tool
            would hand back a summary, and a summary drops the prop tables.
          </li>
          <li>
            With no network, the agent reads <InlineCode>/llms-full.txt</InlineCode>{" "}
            saved when the task started.
          </li>
          <li>
            Each component page documents the installed source and its props;
            the types in your project win if you have an older copy.
          </li>
        </ul>
        <Prose>
          Some agents block the network or ask before each fetch. Allow the
          docs domain, or the agent works from the saved copy:
        </Prose>
        <ProseTableWithHead
          head={["Agent", "Setting"]}
          rows={agentNetworkRows.map(([agent, setting]) => [agent, setting])}
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="lint-rules">
          Lint rules
        </Heading>
        <Prose>
          The plugin ships five rules. These are the ones agents hit most.
        </Prose>
        <ProseTableWithHead
          head={["Rule", "What it catches"]}
          rows={agentLintRows.map(([rule, catches]) => [
            <code key={rule} className="font-mono text-code-sm">
              {rule}
            </code>,
            catches,
          ])}
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="refused-classes">
          Refused classes
        </Heading>
        <Prose>
          When a part refuses a class, the agent works down this list. It never
          forks or patches a component and never silences the rule.
        </Prose>
        <div>
        <ol className="flex max-w-[680px] flex-col gap-4">
          {refusedClassSteps.map((step, index) => (
            <li key={step.id} className="flex gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-border bg-background text-meta text-muted-foreground">
                {index + 1}
              </span>
              <div className="flex flex-col gap-1">
                <h3
                  id={step.id}
                  className="scroll-mt-20 text-heading-sm text-foreground"
                >
                  {step.title}
                </h3>
                <p className="text-body-lg text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="this-site">
          This site
        </Heading>
        <Prose>
          Every page is also plain Markdown, so an agent can read these docs
          without a browser.
        </Prose>
        <ProseTableWithHead
          head={["Address", "What it returns"]}
          rows={thisSiteRows.map(([address, description]) => [
            <code key={address} className="font-mono text-code-sm">
              {address}
            </code>,
            description,
          ])}
        />
        <ProseCodeBlock
          code={`curl -fsSL https://<domain>/llms.txt
curl -fsSL https://<domain>/docs/components/button.md`}
          language="bash"
          title="Fetch docs"
        />
      </FoundationContent>

      <PrevNext
        prev={{ title: "How it works", href: "/docs/get-started/how-it-works" }}
        next={{ title: "Color", href: "/docs/foundations/color" }}
      />
    </DocsPageShell>
  )
}
