import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { FoundationContent } from "@/components/foundations/foundation-primitives"
import {
  InlineCode,
  Prose,
  ProseCodeBlock,
  ProseTableWithHead,
} from "@/components/foundations/foundation-primitives"
import {
  agentLintRowData,
  agentNetworkRows,
  agentsMdSnippet,
  refusedClassSteps,
  thisSiteRows,
} from "@/content/get-started-content"
import { forAgentsSections } from "@/content/page-sections"
import { forAgentsDescription, oxlintConfig } from "@/content/reference-content"
import {
  Steps,
  StepsContent,
  StepsIndicator,
  StepsItem,
  StepsTitle,
} from "@minthe-ui/ui/steps"

function inlineCodeText(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, index) =>
    part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
      <InlineCode key={index}>{part.slice(1, -1)}</InlineCode>
    ) : (
      part
    )
  )
}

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

      <Steps className="leading-[1.7333]">
        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>
              <Heading as="h2" id="point-your-agent-at-the-docs">
                Point your agent at the docs
              </Heading>
            </StepsTitle>
            <FoundationContent tone="weak" flow>
              <Prose>
                Add a short note to <InlineCode>AGENTS.md</InlineCode> so the
                agent opens the agent docs and the component pages before it
                writes UI. Replace <InlineCode>{"<docs-origin>"}</InlineCode>{" "}
                with this site&apos;s origin.
              </Prose>
              <ProseCodeBlock
                code={agentsMdSnippet}
                language="md"
                title="AGENTS.md"
              />
            </FoundationContent>
          </StepsContent>
        </StepsItem>

        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>
              <Heading as="h2" id="turn-on-the-lint">
                Turn on the lint
              </Heading>
            </StepsTitle>
            <FoundationContent tone="weak" flow>
              <Prose>
                Add the Minthe preset to your Oxlint config. It enables the
                same five rules through Oxlint&apos;s JS plugin support, and
                each error names what the part accepts so the agent can fix its
                own code. The plugin also works with ESLint&apos;s flat config.
              </Prose>
              <ProseCodeBlock
                code={oxlintConfig}
                language="ts"
                title="oxlint.config.ts"
              />
            </FoundationContent>
          </StepsContent>
        </StepsItem>
      </Steps>

      <FoundationContent>
        <Heading as="h2" id="how-the-agent-docs-stay-current">
          How the agent docs stay current
        </Heading>
        <Prose>
          The agent docs hold the rules and a table that names a page for each
          job. The pages hold the API, and the agent fetches them from this
          site when it needs one, so a docs fix reaches every project on its
          next task.
        </Prose>
        <ul>
          <li>
            {inlineCodeText(
              "The agent fetches pages with `curl` from `/agents/<page>.md`. A browsing tool would hand back a summary, and a summary drops the prop tables."
            )}
          </li>
          <li>
            {inlineCodeText(
              "`/agents/index.md` lists every page the agent reads, without examples."
            )}
          </li>
          <li>
            {inlineCodeText(
              "Each page names the package version it documents. If your project has an older version installed, its types win."
            )}
          </li>
          <li>
            {inlineCodeText(
              "The pages are generated from the same source as this documentation, so a fix reaches every project on its next fetch."
            )}
          </li>
        </ul>
        <Prose>
          {inlineCodeText(
            "Some agents block the network or ask before each fetch. Allow `<docs-origin>`, the host that serves `/agents/*`, or the agent works from pages you save locally:"
          )}
        </Prose>
        <ProseTableWithHead
          head={["Agent", "Setting"]}
          rows={agentNetworkRows.map(([agent, setting]) => [
            <span key={agent}>{agent}</span>,
            inlineCodeText(setting),
          ])}
        />
      </FoundationContent>

      <FoundationContent>
        <Heading as="h2" id="lint-rules">
          Lint rules
        </Heading>
        <Prose>
          The plugin ships five rules that catch the mistakes agents hit most.
        </Prose>
        <ProseTableWithHead
          head={["Rule", "What it catches"]}
          rows={agentLintRowData.map(([rule, catches]) => [
            <code key={rule} className="font-mono text-code-sm">
              {rule}
            </code>,
            inlineCodeText(catches),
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
        <div style={{ marginTop: "16px" }}>
          <Steps className="leading-[1.7333]">
            {refusedClassSteps.map((step) => (
              <StepsItem key={step.id}>
                <StepsIndicator />
                <StepsContent>
                  <StepsTitle>
                    <Heading as="h3" id={step.id}>
                      {step.title}
                    </Heading>
                  </StepsTitle>
                  <div>
                    <p>{inlineCodeText(step.description)}</p>
                  </div>
                </StepsContent>
              </StepsItem>
            ))}
          </Steps>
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
      </FoundationContent>

      <PrevNext
        prev={{ title: "How it works", href: "/docs/get-started/how-it-works" }}
        next={{ title: "Color", href: "/docs/foundations/color" }}
      />
    </DocsPageShell>
  )
}
