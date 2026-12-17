import type { ComponentDoc } from "@/content/component-doc-types"
import { foundationDocs, type FoundationDoc } from "@/content/foundation-docs"
import {
  agentClientTabs,
  agentNetworkRows,
  agentsLintConfig,
  agentsMdSnippet,
  brandThemeCode,
  installAddCommands,
  installCnCode,
  installCssCode,
  installFontCode,
  installFontCommand,
  installImportCode,
  installLayoutCode,
  installPitfalls,
  installRegistryCommands,
  refusedClassSteps,
  rootLayoutParts,
  themeDirectionRows,
  thisSiteRows,
} from "@/content/get-started-content"
import {
  agentLintRules,
  agentsFileRules,
  changelogDescription,
  changelogEntries,
  componentsIndexDescription,
  forAgentsDescription,
  howItWorksDescription,
  installDescription,
  introductionDescription,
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
  const install =
    doc.install ?? `pnpm dlx shadcn@latest add @minthe/${doc.slug}`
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
  lines.push("## Installation", "", codeBlock(install, "bash"), "")

  const examples = doc.examples.filter(
    (example) => example.code || example.description
  )
  if (examples.length > 0) {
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

  if (doc.props?.length) {
    lines.push("## Props", "")
    for (const part of doc.props) {
      const rows = part.props.map((prop) => [
        prop.name,
        prop.type,
        prop.default,
        prop.description,
      ])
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
    "- Every component, installed from the shadcn registry with its own source file",
    "- A Tailwind CSS v4 theme with the color, radius, shadow, and type tokens the components use, which your own layout can use too",
    "- An ESLint plugin whose `minthe/no-restyle` rule catches restyled components",
    "- `createTheme` and `themeToCss`, which build a theme in your brand color",
    "",
    `[How it works](${pageUrl(base, "/docs/get-started/how-it-works.md")}) explains how these pieces fit together. [For agents](${pageUrl(base, "/docs/get-started/for-agents.md")}) covers the rules and \`llms.txt\` for coding agents, which come from this site, not the package.`,
    "",
    "## Where to go",
    "",
    `- [Install](${pageUrl(base, "/docs/get-started/install.md")}): The registry, one CSS import, and the root layout.`,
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
    "## Install the package",
    "",
    "Minthe is distributed through a shadcn registry. Register the `@minthe` namespace once with your shadcn setup. In local development the domain is `http://localhost:3000`.",
    "",
    codeBlock(installRegistryCommands[0].code, "bash"),
    "",
    "Then add a component. Its source is copied into your project, so there is no runtime package to import.",
    "",
    codeBlock(installAddCommands[0].code, "bash"),
    "",
    "## Add the CSS",
    "",
    "The theme entry includes Tailwind and Minthe's tokens. Import it once in your global stylesheet, then enable the class-based dark variant.",
    "",
    codeBlock(installCssCode, "css"),
    "",
    "## Load the fonts",
    "",
    "Minthe ships no font files. The theme imports Inter and Paper Mono from `@fontsource-variable` and exposes them as `--font-inter` and `--font-paper-mono`. Install the two packages once:",
    "",
    codeBlock(installFontCommand, "bash"),
    "",
    "Or load the same two variables yourself with `next/font` and set them on `<html>`:",
    "",
    codeBlock(installFontCode, "tsx"),
    "",
    "## Add the root layout",
    "",
    "A small theme script runs before the first paint, one toast provider serves the whole app, and a single tooltip provider shares its open delay.",
    "",
    codeBlock(installLayoutCode, "tsx"),
    "",
    "## Use Minthe's cn",
    "",
    "A standard `cn` built on `clsx` and `tailwind-merge` can mistake token classes such as `text-body` for color utilities and drop them. The registry installs a preconfigured version in `lib/cn.ts`. Re-export it from `lib/utils.ts` instead of writing your own, so shadcn imports from the usual path:",
    "",
    codeBlock(installCnCode, "ts"),
    "",
    "## Import",
    "",
    "Import each component from the copied source path so your bundle gets only what you use. Inside the Minthe workspace, use `@minthe/ui/<name>` instead.",
    "",
    codeBlock(installImportCode, "tsx"),
    "",
    "## Pitfalls",
    "",
    "Each of these fails silently, with nothing in the console.",
    "",
    markdownTable(["Setting", "What goes wrong"], installPitfalls),
    "",
    "## Root layout parts",
    "",
    "`DirectionProvider` is not in the snippet above. Add it when the app supports right-to-left layouts.",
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
    "Minthe is distributed as source through the registry. Pin the registry URL or commit the installed component files: updating the library does not overwrite code you copied. See [For agents](" + pageUrl(base, "/docs/get-started/for-agents.md") + ") for the rules that keep installed code compatible.",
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
    codeBlock(brandThemeCode, "tsx"),
    "",
    "## Agents follow the same rules",
    "",
    "`AGENTS.md` and the agent docs teach coding agents the rules, read the component docs from this site, and review the result. Agents run the same lint, so their code passes the same checks as yours.",
    "",
    "## Import what you use",
    "",
    "Each component is its own registry item, such as `@minthe/accordion`, so you install and import only what you use. `@minthe/theme/index.css` builds one stylesheet with the tokens for every component, while the component source lives in your project after install. See [Install](" + pageUrl(base, "/docs/get-started/install.md") + ") for the full setup.",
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
    "## Add one line to AGENTS.md",
    "",
    "Agents read `AGENTS.md` on every task, so the note makes them open the rules and the agent docs before they write UI.",
    "",
    codeBlock(agentsMdSnippet, "md"),
    "",
    "The repository rules list the component boundaries: component source lives in `packages/ui`, only packages/ui imports Base UI, only semantic tokens are allowed, and `className` accepts layout classes only. The full list is in `AGENTS.md`:",
    "",
    ...agentsFileRules.map((rule) => `- ${rule}`),
    "",
    "## Load the docs",
    "",
    "Every page is also plain Markdown, so an agent can read the docs without a browser. Allow the docs domain in your agent's configuration:",
    "",
    ...agentClientTabs.map(
      (tab) => `### ${tab.label}\n\n${codeBlock(tab.code, tab.language)}`
    ),
    "",
    "## Turn on the lint",
    "",
    "Add `@minthe/eslint-plugin` to your flat config and turn on the five rules. Each error names what the part accepts, so the agent can fix its own code.",
    "",
    codeBlock(agentsLintConfig, "ts"),
    "",
    "## How the docs stay current",
    "",
    "The docs site is the source of truth. It holds the rules and a page for each component; the agent fetches the page it needs, so a docs fix reaches every project on its next task. Nobody reinstalls anything.",
    "",
    "- The agent fetches pages with `curl` from `/docs/<page>.md`. A browsing tool would hand back a summary, and a summary drops the prop tables.",
    "- With no network, the agent reads `/llms-full.txt` saved when the task started.",
    "- Each component page documents the installed source and its props; the types in your project win if you have an older copy.",
    "",
    "Some agents block the network or ask before each fetch. Allow the docs domain, or the agent works from the saved copy:",
    "",
    markdownTable(["Agent", "Setting"], agentNetworkRows),
    "",
    "## Lint rules",
    "",
    "The plugin ships five rules. These are the ones agents hit most.",
    "",
    markdownTable(
      ["Rule", "What it catches"],
      agentLintRules.map((rule) => [rule.name, rule.catches])
    ),
    "",
    "## Refused classes",
    "",
    "When a part refuses a class, the agent works down this list. It never forks or patches a component and never silences the rule.",
    "",
    ...refusedClassSteps.flatMap((step, index) => [
      `### ${index + 1}. ${step.title}`,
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
      `pnpm dlx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json
pnpm dlx shadcn@latest add @minthe/button`,
      "bash"
    ),
    "",
    "## 2. Import the theme once",
    "",
    codeBlock(
      `@import "@minthe/theme/index.css";`,
      "css"
    ),
    "",
    "## 3. Verify",
    "",
    codeBlock(
      `pnpm dlx shadcn@latest add @minthe/button --dry-run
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
    `Every page is also plain Markdown. Full content: ${pageUrl(base, "/llms-full.txt")}. Agent rules: ${pageUrl(base, "/docs/get-started/for-agents.md")}.`,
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
