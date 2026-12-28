import type { ComponentDoc } from "@/content/component-doc-types"
import { agentDocsVersion, uiPackageSpecifier } from "@/content/package-metadata"
import referenceText from "@/content/minthe-page-text.json"
import { foundationDocs, type FoundationDoc } from "@/content/foundation-docs"
import {
  agentLintRowData,
  agentNetworkRows,
  agentsMdSnippet,
  installCnCode,
  installCssTabs,
  installImportCode,
  installLayoutCode,
  installPackageCommands,
  installPitfalls,
  refusedClassSteps,
  rootLayoutParts,
  themeDirectionRows,
  thisSiteRows,
} from "@/content/get-started-content"
import {
  changelogDescription,
  changelogEntries,
  componentsIndexDescription,
  forAgentsDescription,
  howItWorksDescription,
  installDescription,
  introductionDescription,
  oxlintConfig,
  registryDescription,
} from "@/content/reference-content"
import { allComponentDocs } from "@/utils/component-docs"
import {
  registryGroups,
  registryItemCount,
  registryOtherCount,
} from "@/utils/registry-summary"

export type MarkdownOptions = {
  origin?: string
  frontmatter?: boolean
  document?: boolean
  examples?: boolean
}

function normalizeOrigin(origin = "") {
  return origin.replace(/\/$/, "")
}

function pageUrl(origin: string, path: string) {
  return origin ? `${origin}${path}` : path
}

function oneLine(value: string) {
  return value.replace(/\s+/g, " ").trim()
}

function shortDescription(value: string, max = 140) {
  const line = oneLine(value)
  return line.length > max ? `${line.slice(0, max - 1)}…` : line
}

function yamlString(value: string) {
  return JSON.stringify(oneLine(value))
}

function frontmatterBlock(
  meta: {
    title: string
    description: string
    url?: string
    group?: string
  },
  enabled: boolean
) {
  if (!enabled) return ""
  const lines = [
    "---",
    `title: ${yamlString(meta.title)}`,
    `description: ${yamlString(meta.description)}`,
  ]
  if (meta.group) lines.push(`group: ${yamlString(meta.group)}`)
  if (meta.url) lines.push(`url: ${yamlString(meta.url)}`)
  lines.push("---", "")
  return lines.join("\n")
}

function indexNote(origin: string) {
  return `> Index of all pages for agents: [llms.txt](${pageUrl(origin, "/llms.txt")})`
}

function tableCell(value: string | undefined) {
  const cell = value === undefined || value === "" ? "—" : oneLine(value)
  return cell.replace(/\|/g, "\\|")
}

function markdownTable(head: string[], rows: (string | undefined)[][]) {
  return [
    `| ${head.join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(tableCell).join(" | ")} |`),
  ].join("\n")
}

function codeBlock(code: string, language = "tsx") {
  return `\`\`\`${language}\n${code.trimEnd()}\n\`\`\``
}

export function siteOrigin(request: Request): string {
  const configured = (
    process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL
  )?.replace(/\/$/, "")
  if (configured) return configured

  const url = new URL(request.url)
  const host = request.headers.get("x-forwarded-host")
  const proto = request.headers.get("x-forwarded-proto")
  if (host) {
    return `${proto ?? url.protocol.replace(/:$/, "")}://${host}`
  }
  return url.origin
}

export function componentDocToMarkdown(
  doc: ComponentDoc,
  options: MarkdownOptions = {}
): string {
  const { origin = "", frontmatter = true, document = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, `/docs/components/${doc.slug}`)
  const install = doc.install ?? `pnpm add ${uiPackageSpecifier}`
  const lines: string[] = []

  if (frontmatter && document) {
    lines.push(
      frontmatterBlock(
        {
          title: doc.title,
          description: doc.description,
          group: doc.group,
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  lines.push(indexNote(base), "")
  lines.push(`# ${doc.title}`, "", oneLine(doc.description), "")
  lines.push(
    "## Installation",
    "",
    `Install \`@minthe-ui/ui\` and import from \`@minthe-ui/ui/${doc.slug}\`:`,
    "",
    codeBlock(install, "bash"),
    ""
  )

  const examples = doc.examples.filter(
    (example) => example.code || example.description
  )
  if (options.examples !== false && examples.length > 0) {
    lines.push("## Examples", "")
    for (const example of examples) {
      lines.push(`### ${example.title}`, "")
      if (example.description) lines.push(oneLine(example.description), "")
      if (example.code) lines.push(codeBlock(example.code), "")
    }
  }

  if (doc.anatomy) {
    lines.push("## Anatomy", "", codeBlock(doc.anatomy), "")
  }

  const reference = (
    referenceText as unknown as Record<string, { api?: ComponentDoc["props"] }>
  )[doc.slug]
  const props = reference?.api
    ? reference.api.map((part) => ({
        ...part,
        props: part.props.map((prop) => ({
          ...prop,
          default: prop.default ?? undefined,
        })),
      }))
    : doc.props

  if (props?.length) {
    lines.push("## Props", "")
    for (const part of props) {
      const rows = part.props.map((prop) => {
        const badges = prop.badges?.length
          ? `Badges: ${prop.badges.map((badge) => `\`${badge}\``).join(", ")}.`
          : ""
        const note = [prop.description, badges].filter(Boolean).join(" ")
        return [prop.name, prop.type, prop.default, note]
      })
      lines.push(
        `### ${part.part}`,
        "",
        markdownTable(["Name", "Type", "Default", "Note"], rows),
        ""
      )
    }
  }

  if (doc.keys?.length) {
    lines.push(
      "## Keys",
      "",
      markdownTable(
        ["Key", "Action"],
        doc.keys.map((row) => [row.keys, row.action])
      ),
      ""
    )
  }

  if (doc.stylingHooks?.length) {
    lines.push(
      "## Styling hooks",
      "",
      markdownTable(
        ["Hook", "Description"],
        doc.stylingHooks.map((hook) => [hook.name, hook.description])
      ),
      ""
    )
  }

  if (doc.lintContract?.rows.length) {
    lines.push("## Lint contract", "")
    if (doc.lintContract.intro) {
      lines.push(oneLine(doc.lintContract.intro), "")
    }
    lines.push(
      markdownTable(
        ["Part", "className accepts", "Change the look with"],
        doc.lintContract.rows.map((row) => [
          row.part,
          row.accepts.join(", "),
          row.lookWith.join(", "),
        ])
      ),
      ""
    )
  } else if (doc.classNameContract?.length) {
    lines.push(
      "## className contract",
      "",
      markdownTable(
        ["Part", "Accepts", "Guidance"],
        doc.classNameContract.map((row) => [
          row.part,
          row.accepts,
          row.guidance,
        ])
      ),
      ""
    )
  }

  if (doc.accessibility?.length) {
    lines.push(
      "## Accessibility",
      "",
      ...doc.accessibility.map((item) => `- ${oneLine(item)}`),
      ""
    )
  }

  if (doc.gotchas?.length) {
    lines.push(
      "## Gotchas",
      "",
      ...doc.gotchas.map((item) => `- ${oneLine(item)}`),
      ""
    )
  }

  if (doc.patterns?.length) {
    lines.push("## Patterns", "")
    for (const pattern of doc.patterns) {
      lines.push(`### ${pattern.title}`, "")
      if (pattern.description) lines.push(oneLine(pattern.description), "")
      if (pattern.code) lines.push(codeBlock(pattern.code), "")
    }
  }

  return `${lines.join("\n").trimEnd()}\n`
}

export function foundationDocToMarkdown(
  doc: FoundationDoc,
  options: MarkdownOptions = {}
): string {
  const { origin = "", frontmatter = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, `/docs/foundations/${doc.slug}`)
  const lines: string[] = []

  if (frontmatter) {
    lines.push(
      frontmatterBlock(
        {
          title: doc.title,
          description: doc.description,
          group: "Foundations",
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  lines.push(indexNote(base), "", doc.markdown.trimEnd(), "")
  return `${lines.join("\n").trimEnd()}\n`
}

export function componentsIndexMarkdown(options: MarkdownOptions = {}): string {
  const { origin = "", frontmatter = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, "/docs/components")
  const lines: string[] = []

  if (frontmatter) {
    lines.push(
      frontmatterBlock(
        {
          title: "Components",
          description: componentsIndexDescription,
          group: "Components",
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  const docs = sortedComponentDocs()

  lines.push(
    indexNote(base),
    "",
    "# Components",
    "",
    oneLine(componentsIndexDescription),
    ""
  )

  for (const doc of docs) {
    lines.push(
      `- [${doc.title}](${pageUrl(base, `/docs/components/${doc.slug}.md`)}): ${shortDescription(doc.description)}`
    )
  }
  lines.push("")

  return `${lines.join("\n").trimEnd()}\n`
}

export function introductionMarkdown(options: MarkdownOptions = {}): string {
  const { origin = "", frontmatter = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, "/docs")
  const lines: string[] = []

  if (frontmatter) {
    lines.push(
      frontmatterBlock(
        {
          title: "Minthe Design System",
          description: introductionDescription,
          group: "Get started",
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  lines.push(
    indexNote(base),
    "",
    "# Minthe Design System",
    "",
    introductionDescription,
    "",
    "Import a component, pass props such as `variant` or `size`, and it renders with Minthe's colors, spacing, radius, and type in light and dark mode. You write no CSS for a button, a dialog, or a table.",
    "",
    "Base UI handles focus, keyboard, and screen readers, so a Dialog traps focus and closes on Esc by itself. For that behavior without Minthe's look, use Base UI directly.",
    "",
    "The package contains:",
    "",
    "- Every component, imported from `@minthe-ui/ui` by its own entry point",
    "- A Tailwind CSS v4 theme with the color, radius, shadow, and type tokens the components use, which your own layout can use too",
    "- An ESLint plugin whose `minthe/no-restyle` rule catches restyled components",
    "- `createTheme` and `themeToCss`, which build a theme in your brand color",
    "",
    `[How it works](${pageUrl(base, "/docs/get-started/how-it-works.md")}) explains how these pieces fit together. [For agents](${pageUrl(base, "/docs/get-started/for-agents.md")}) covers the rules and \`llms.txt\` for coding agents, which come from this site, not the package.`,
    "",
    "## Where to go",
    "",
    `- [Install](${pageUrl(base, "/docs/get-started/install.md")}): Install the package, add one CSS import, and mount the root layout.`,
    `- [For agents](${pageUrl(base, "/docs/get-started/for-agents.md")}): The rules, the lint plugin, and llms.txt.`,
    `- [Foundations](${pageUrl(base, "/docs/foundations/color.md")}): Color, type, radius, shadows, and more.`,
    `- [Components](${pageUrl(base, "/docs/components/accordion.md")}): Every component, with props and examples.`,
    ""
  )

  return `${lines.join("\n").trimEnd()}\n`
}

export function installMarkdown(options: MarkdownOptions = {}): string {
  const { origin = "", frontmatter = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, "/docs/get-started/install")
  const lines: string[] = []

  if (frontmatter) {
    lines.push(
      frontmatterBlock(
        {
          title: "Install",
          description: installDescription,
          group: "Get started",
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  lines.push(
    indexNote(base),
    "",
    "# Install",
    "",
    oneLine(installDescription),
    "",
    "## Step 1. Install the package",
    "",
    "Install `@minthe-ui/ui`. It brings `@minthe-ui/theme` and the component dependencies with it.",
    "",
    ...installPackageCommands.map(
      (tab) => `**${tab.label}**\n\n${codeBlock(tab.code, "bash")}\n`
    ),
    "## Step 2. Add the CSS",
    "",
    "The JavaScript imports no CSS. Pick an entry and add it to your global stylesheet. The one-line entry loads Tailwind CSS, the Minthe theme, the Inter and Paper Mono fonts, and a source hint for the component classes. With your own Tailwind entry, import `@minthe-ui/theme/theme.css` and add an `@source` rule for `@minthe-ui/ui/dist`; adjust the relative path to your stylesheet.",
    "",
    ...installCssTabs.map(
      (tab) => `**${tab.label}**\n\n\`\`\`css tab="${tab.label}"\n${tab.code}\n\`\`\`\n`
    ),
    "## Step 3. Add the root layout",
    "",
    "`KbdPlatformScript` runs before the first paint. Add `TooltipProvider` when you use Tooltip, and mount one `Toaster` when you call `toast()`.",
    "",
    codeBlock(installLayoutCode, "tsx").replace("```tsx", '```tsx title="layout.tsx"'),
    "",
    "## Step 4. Use Minthe's cn",
    "",
    "A standard `cn` built on clsx and tailwind-merge mistakes token classes such as `text-14-regular` for colors and drops them. Re-export Minthe's instead.",
    "",
    codeBlock(installCnCode, "ts").replace("```ts", '```ts title="lib/cn.ts"'),
    "",
    "## Import",
    "",
    "Import each component from its own path, so your bundle gets only what you use.",
    "",
    codeBlock(installImportCode, "tsx").replace("```tsx", '```tsx title="page.tsx"'),
    "",
    "## Pitfalls",
    "",
    "These setup mistakes fail silently, with nothing in the console.",
    "",
    markdownTable(["Setting", "What goes wrong"], installPitfalls),
    "",
    "## Root layout parts",
    "",
    "Add `TooltipProvider` only if you use Tooltip, and `Toaster` only if you call `toast()`.",
    "",
    markdownTable(["Part", "What it does"], rootLayoutParts),
    "",
    "## Theme and direction",
    "",
    "Set these once, on `<html>`.",
    "",
    markdownTable(["Setting", "Effect"], themeDirectionRows),
    "",
    "## Versioning",
    "",
    "Minthe is pre-1.0. Pin the exact version you test against; releases may rename props.",
    ""
  )

  return `${lines.join("\n").trimEnd()}\n`
}

export function howItWorksMarkdown(options: MarkdownOptions = {}): string {
  const { origin = "", frontmatter = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, "/docs/get-started/how-it-works")
  const lines: string[] = []

  if (frontmatter) {
    lines.push(
      frontmatterBlock(
        {
          title: "How it works",
          description: howItWorksDescription,
          group: "Get started",
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  lines.push(
    indexNote(base),
    "",
    "# How it works",
    "",
    oneLine(howItWorksDescription),
    "",
    "## Layout is yours",
    "",
    "On a component, `className` takes width, margins, and position. Padding, color, or radius classes fail the `minthe/no-restyle` rule, and the error names exactly what that part accepts.",
    "",
    "## Your brand is a theme",
    "",
    "To change the brand color, build a theme with `createTheme` and write it out with `themeToCss`. You never override a component's classes to do it.",
    "",
    "## Agents follow the same rules",
    "",
    "This documentation is published as Markdown and the ESLint plugin ships five rules for Minthe components, so an agent can read the same docs and run the same checks as you.",
    "",
    "## Import what you use",
    "",
    "Each component has its own entry point, such as `@minthe-ui/ui/accordion`, so your bundle gets only the JavaScript you import. `@minthe-ui/ui/tailwind.css` builds one stylesheet with classes for every component. If your app already imports Tailwind, use `@minthe-ui/theme/theme.css` with an `@source` rule for `@minthe-ui/ui/dist`. Both setups are shown on Install.",
    ""
  )

  return `${lines.join("\n").trimEnd()}\n`
}

export function forAgentsMarkdown(options: MarkdownOptions = {}): string {
  const { origin = "", frontmatter = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, "/docs/get-started/for-agents")
  const lines: string[] = []

  if (frontmatter) {
    lines.push(
      frontmatterBlock(
        {
          title: "For agents",
          description: forAgentsDescription,
          group: "Get started",
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  lines.push(
    indexNote(base),
    "",
    "# For agents",
    "",
    oneLine(forAgentsDescription),
    "",
    "## Step 1. Point your agent at the docs",
    "",
    "Add a short note to `AGENTS.md` so the agent opens the agent docs and the component pages before it writes UI. Replace `<docs-origin>` with this site's origin.",
    "",
    codeBlock(agentsMdSnippet, "text").replace("```text", '```text title="AGENTS.md"'),
    "",
    "## Step 2. Turn on the lint",
    "",
    "Add the Minthe preset to your Oxlint config. It enables the same five rules through Oxlint's JS plugin support, and each error names what the part accepts so the agent can fix its own code. The plugin also works with ESLint's flat config.",
    "",
    codeBlock(oxlintConfig, "ts").replace("```ts", '```ts title="oxlint.config.ts"'),
    "",
    "## How the agent docs stay current",
    "",
    "The agent docs hold the rules and a table that names a page for each job. The pages hold the API, and the agent fetches them from this site when it needs one, so a docs fix reaches every project on its next task.",
    "",
    "* The agent fetches pages with `curl` from `/agents/<page>.md`. A browsing tool would hand back a summary, and a summary drops the prop tables.",
    "* `/agents/index.md` lists every page the agent reads, without examples.",
    "* Each page names the package version it documents. If your project has an older version installed, its types win.",
    "* The pages are generated from the same source as this documentation, so a fix reaches every project on its next fetch.",
    "",
    "Some agents block the network or ask before each fetch. Allow `<docs-origin>`, the host that serves `/agents/*`, or the agent works from pages you save locally:",
    "",
    markdownTable(["Agent", "Setting"], agentNetworkRows),
    "",
    "## Lint rules",
    "",
    "The plugin ships five rules that catch the mistakes agents hit most.",
    "",
    markdownTable(["Rule", "What it catches"], agentLintRowData),
    "",
    "## Refused classes",
    "",
    "When a part refuses a class, the agent works down this list. It never forks or patches a component and never silences the rule.",
    "",
    ...refusedClassSteps.flatMap((step, index) => [
      `### Step ${index + 1}. ${step.title}`,
      "",
      step.description,
      "",
    ]),
    "## This site",
    "",
    "Every page is also plain Markdown, so an agent can read these docs without a browser.",
    "",
    markdownTable(["Address", "What it returns"], thisSiteRows),
    ""
  )

  return `${lines.join("\n").trimEnd()}\n`
}

const AGENT_DOCS_VERSION = agentDocsVersion

function agentDocsHeader(origin: string) {
  return `> Documents @minthe-ui/ui ${AGENT_DOCS_VERSION}. Agent docs revision 1. All pages: ${pageUrl(origin, "/agents/index.md")}`
}

function withAgentDocsHeader(markdown: string, origin: string) {
  const header = agentDocsHeader(origin)
  const index = markdown.indexOf("> Index of all pages for agents:")
  if (index === -1) return `${header}\n\n${markdown}`
  const lineEnd = markdown.indexOf("\n", index)
  return `${markdown.slice(0, index)}${header}${lineEnd === -1 ? "\n" : markdown.slice(lineEnd)}`
}

export function agentDocsIndexMarkdown(origin = ""): string {
  const base = normalizeOrigin(origin)
  const pages = [
    ...allComponentDocs().map((doc) => ({
      slug: doc.slug,
      description: doc.description,
    })),
    ...foundationDocs.map((doc) => ({
      slug: doc.slug,
      description: doc.description,
    })),
    { slug: "for-agents", description: forAgentsDescription },
    { slug: "how-it-works", description: howItWorksDescription },
    { slug: "install", description: installDescription },
  ].sort((a, b) => a.slug.localeCompare(b.slug, "en"))

  const lines = [
    "# Minthe docs for agents",
    "",
    agentDocsHeader(base),
    "",
    `Fetch a page with \`curl -fsSL ${pageUrl(base, "/agents/<page>.md")}\`. Each page is plain Markdown.`,
    "",
    ...pages.map(
      (page) =>
        `- [${page.slug}](${pageUrl(base, `/agents/${page.slug}.md`)}): ${shortDescription(page.description, 200)}`
    ),
    "",
  ]
  return lines.join("\n")
}

export function agentDocMarkdown(slug: string, origin = ""): string | null {
  const base = normalizeOrigin(origin)
  const component = allComponentDocs().find((doc) => doc.slug === slug)
  if (component) {
    return withAgentDocsHeader(
      componentDocToMarkdown(component, {
        origin: base,
        frontmatter: false,
        document: false,
        examples: false,
      }),
      base
    )
  }
  const foundation = foundationDocs.find((doc) => doc.slug === slug)
  if (foundation) {
    return withAgentDocsHeader(
      foundationDocToMarkdown(foundation, { origin: base, frontmatter: false }),
      base
    )
  }
  if (slug === "install") {
    return withAgentDocsHeader(
      installMarkdown({ origin: base, frontmatter: false }),
      base
    )
  }
  if (slug === "how-it-works") {
    return withAgentDocsHeader(
      howItWorksMarkdown({ origin: base, frontmatter: false }),
      base
    )
  }
  if (slug === "for-agents") {
    return withAgentDocsHeader(
      forAgentsMarkdown({ origin: base, frontmatter: false }),
      base
    )
  }
  return null
}

export function changelogMarkdown(options: MarkdownOptions = {}): string {
  const { origin = "", frontmatter = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, "/docs/changelog")
  const lines: string[] = []

  if (frontmatter) {
    lines.push(
      frontmatterBlock(
        {
          title: "Changelog",
          description: changelogDescription,
          group: "Get started",
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  lines.push(
    indexNote(base),
    "",
    "# Changelog",
    "",
    oneLine(changelogDescription),
    ""
  )

  for (const entry of changelogEntries) {
    lines.push(
      `## ${entry.version} — ${entry.title}`,
      "",
      `日期：${entry.dateLabel}`,
      "",
      ...entry.body.map((item) => `- ${item}`),
      ""
    )
  }

  return `${lines.join("\n").trimEnd()}\n`
}

export function registryMarkdown(options: MarkdownOptions = {}): string {
  const { origin = "", frontmatter = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, "/docs/settings/registry")
  const lines: string[] = []

  if (frontmatter) {
    lines.push(
      frontmatterBlock(
        {
          title: "Registry",
          description: registryDescription,
          group: "Settings",
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  const groupRows = registryGroups.map((group) => [
    `\`${group.type}\``,
    group.label,
    String(group.count),
    group.description,
  ])
  if (registryOtherCount > 0) {
    groupRows.push(["other", "Other", String(registryOtherCount), "其他类型条目。"])
  }

  lines.push(
    indexNote(base),
    "",
    "# Registry",
    "",
    oneLine(registryDescription),
    "",
    `Registry 清单共 ${registryItemCount} 个 item，分为 ${registryGroups.length} 个分组：`,
    "",
    markdownTable(["Type", "Group", "Count", "Description"], groupRows),
    "",
    "## 1. Add the namespace",
    "",
    codeBlock(
      `pnpm dlx shadcn@latest registry add @minthe-ui=https://<domain>/r/{name}.json
pnpm dlx shadcn@latest add @minthe-ui/button`,
      "bash"
    ),
    "",
    "## 2. Import the theme once",
    "",
    codeBlock(
      `@import "@minthe-ui/theme/index.css";`,
      "css"
    ),
    "",
    "## 3. Verify",
    "",
    codeBlock(
      `pnpm dlx shadcn@latest add @minthe-ui/button --dry-run
pnpm type-check
pnpm build`,
      "bash"
    ),
    ""
  )

  return `${lines.join("\n").trimEnd()}\n`
}

function sortedComponentDocs() {
  return [...allComponentDocs()].sort((a, b) =>
    a.title.localeCompare(b.title, "en")
  )
}

export function llmsTxt(origin = ""): string {
  const base = normalizeOrigin(origin)
  const docs = [...allComponentDocs()].sort((a, b) =>
    a.title.localeCompare(b.title, "en")
  )
  const lines = [
    "# Minthe",
    "",
    `> ${oneLine(introductionDescription)}`,
    "",
    `Every page is also plain Markdown. Full content: ${pageUrl(base, "/llms-full.txt")}. Agent docs: ${pageUrl(base, "/agents/index.md")}. Agent rules: ${pageUrl(base, "/docs/get-started/for-agents.md")}.`,
    "",
    "## Get started",
    `- [Introduction](${pageUrl(base, "/docs.md")}): ${shortDescription(introductionDescription)}`,
    `- [Install](${pageUrl(base, "/docs/get-started/install.md")}): ${shortDescription(installDescription)}`,
    `- [How it works](${pageUrl(base, "/docs/get-started/how-it-works.md")}): ${shortDescription(howItWorksDescription)}`,
    `- [For agents](${pageUrl(base, "/docs/get-started/for-agents.md")}): ${shortDescription(forAgentsDescription)}`,
    "",
    "## Foundations",
    ...foundationDocs.map(
      (doc) =>
        `- [${doc.title}](${pageUrl(base, `/docs/foundations/${doc.slug}.md`)}): ${shortDescription(doc.description)}`
    ),
    "",
    "## Components",
    ...docs.map(
      (doc) =>
        `- [${doc.title}](${pageUrl(base, `/docs/components/${doc.slug}.md`)}): ${shortDescription(doc.description)}`
    ),
    "",
  ]
  return lines.join("\n")
}

export function llmsFullTxt(origin = ""): string {
  const base = normalizeOrigin(origin)
  const sections = [
    introductionMarkdown({ origin: base, frontmatter: false }),
    installMarkdown({ origin: base, frontmatter: false }),
    howItWorksMarkdown({ origin: base, frontmatter: false }),
    forAgentsMarkdown({ origin: base, frontmatter: false }),
    ...foundationDocs.map((doc) =>
      foundationDocToMarkdown(doc, { origin: base, frontmatter: false })
    ),
    ...allComponentDocs().map((doc) =>
      componentDocToMarkdown(doc, {
        origin: base,
        frontmatter: false,
        document: false,
      })
    ),
  ].map((section) => section.trim())

  return `# Minthe — full documentation

> ${oneLine(introductionDescription)}

Index of all pages: ${pageUrl(base, "/llms.txt")}

---

${sections.join("\n\n---\n\n")}
`
}
