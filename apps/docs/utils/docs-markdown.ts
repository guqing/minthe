import type { ComponentDoc } from "@/content/component-doc-types"
import { foundationDocs, type FoundationDoc } from "@/content/foundation-docs"
import {
  agentDocEndpoints,
  agentLintRules,
  agentsFileRules,
  changelogDescription,
  changelogEntries,
  componentsIndexDescription,
  eslintFlatConfig,
  eslintRestyleAllowConfig,
  forAgentsDescription,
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

  if (doc.classNameContract?.length) {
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
          group: "Get started",
          url,
        },
        true
      ).trimEnd()
    )
    lines.push("")
  }

  const docs = sortedComponentDocs()
  const groupOrder = [
    "Form controls",
    "Overlays",
    "Navigation",
    "Content",
    "Media",
    "Blocks",
  ]
  const groups = new Map<string, ComponentDoc[]>()
  for (const doc of docs) {
    const list = groups.get(doc.group) ?? []
    list.push(doc)
    groups.set(doc.group, list)
  }
  const groupNames = [
    ...groupOrder,
    ...[...groups.keys()].filter((name) => !groupOrder.includes(name)),
  ].filter((name) => groups.has(name))

  lines.push(
    indexNote(base),
    "",
    "# Components",
    "",
    oneLine(componentsIndexDescription),
    ""
  )

  for (const groupName of groupNames) {
    lines.push(`## ${groupName}`, "")
    for (const doc of groups.get(groupName) ?? []) {
      lines.push(
        `- [${doc.title}](${pageUrl(base, `/docs/components/${doc.slug}.md`)}): ${shortDescription(doc.description)}`
      )
    }
    lines.push("")
  }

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
          title: "Minthe",
          description: introductionDescription,
          group: "Getting started",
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
    "# Minthe",
    "",
    introductionDescription,
    "",
    "## Principles",
    "",
    "- 组件只使用语义 token。原始 Mentha scale 只存在于 packages/theme/src/tokens.css。",
    "- 行为层只有 Base UI，不引入 Radix 或第二套 headless 库。",
    "- className 只做布局；视觉重设走 variant、size、surface 或 shape。",
    "",
    "## Start here",
    "",
    `- [For agents](${pageUrl(base, "/docs/for-agents.md")}): ${oneLine(forAgentsDescription)}`,
    `- [Registry](${pageUrl(base, "/docs/settings/registry.md")}): ${oneLine(registryDescription)}`,
    `- [Changelog](${pageUrl(base, "/docs/changelog.md")}): ${oneLine(changelogDescription)}`,
    `- [Component index](${pageUrl(base, "/llms.txt")}): 所有页面和一行说明。`,
    "",
    "## Model",
    "",
    "行为层是 Base UI 1.9.0；样式层是 Tailwind CSS v4 + Mentha 语义 token。公开 token 名称采用 shadcn 约定，Mentha 原始 scale 只作为内部实现。",
    ""
  )

  return `${lines.join("\n").trimEnd()}\n`
}

export function forAgentsMarkdown(options: MarkdownOptions = {}): string {
  const { origin = "", frontmatter = true } = options
  const base = normalizeOrigin(origin)
  const url = pageUrl(base, "/docs/for-agents")
  const lines: string[] = []

  if (frontmatter) {
    lines.push(
      frontmatterBlock(
        {
          title: "For agents",
          description: forAgentsDescription,
          group: "Getting started",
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
    "## AGENTS.md 规则",
    "",
    ...agentsFileRules.map((rule) => `- ${rule}`),
    "",
    "## ESLint 插件",
    "",
    "Minthe 提供 `@minthe/eslint-plugin`。错误信息会说明组件接受什么，agent 可以据此修改自己的代码，不要 fork 或绕过组件。",
    "",
    markdownTable(
      ["Rule", "捕获的问题"],
      agentLintRules.map((rule) => [rule.name, rule.catches])
    ),
    "",
    "## Flat config 示例",
    "",
    codeBlock(eslintFlatConfig, "ts"),
    "",
    "`minthe/no-restyle` 接受 `allow` 选项，用来放行少量额外的布局类：",
    "",
    codeBlock(eslintRestyleAllowConfig, "ts"),
    "",
    "## 通过 llms.txt 阅读文档",
    "",
    "不需要浏览器或 HTML 解析。页面 Markdown 保留 Install、Examples、Anatomy、Props 等完整结构。",
    "",
    markdownTable(
      ["地址", "返回内容"],
      agentDocEndpoints.map((endpoint) => [
        `\`${endpoint.path}\``,
        endpoint.description,
      ])
    ),
    "",
    "```bash",
    `curl -fsSL ${pageUrl(base, "/llms.txt")}`,
    "```",
    "",
    "## 工作顺序",
    "",
    "1. 先读 `AGENTS.md` 和本页，确认使用 `@minthe/ui/*`，不手写组件副本。",
    "2. 从 `/llms.txt` 找到需要的组件，再读取 `/docs/components/<slug>.md` 的 Props 和 className 合同。",
    "3. 按 flat config 启用 `@minthe/eslint-plugin`，提交前修复所有规则报错。",
    "4. 不要用视觉类覆盖组件样式；缺 prop 或 variant 时先报告缺口。",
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
          group: "Getting started",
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
    ""
  )

  for (const group of registryGroups) {
    lines.push(
      `- ${group.label}（${group.count}）：${group.names.join("、")}`
    )
  }

  lines.push(
    "",
    "## 1. Add the namespace",
    "",
    codeBlock(
      `pnpm dlx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json
pnpm dlx shadcn@latest add @minthe/button`,
      "bash"
    ),
    "",
    "本地开发时把域名换成 `http://localhost:3000`。",
    "",
    "## 2. Import the theme once",
    "",
    codeBlock(
      `@import "tailwindcss";
@import "@minthe/theme/index.css";`,
      "css"
    ),
    "",
    "theme 包提供 Tailwind v4 的 @theme 字号、语义颜色和 Inter / Paper Mono 字体。不要在应用里再写一份 token。",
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
  const docs = sortedComponentDocs()
  const lines = [
    "# Minthe",
    "",
    `> ${oneLine(introductionDescription)}`,
    "",
    `所有页面都提供 Markdown。完整内容见 ${pageUrl(base, "/llms-full.txt")}；agent 规则见 ${pageUrl(base, "/docs/for-agents.md")}。`,
    "",
    "## Getting started",
    `- [Introduction](${pageUrl(base, "/docs.md")}): ${shortDescription(introductionDescription)}`,
    `- [Components](${pageUrl(base, "/docs/components.md")}): ${shortDescription(componentsIndexDescription)}`,
    `- [For agents](${pageUrl(base, "/docs/for-agents.md")}): ${shortDescription(forAgentsDescription)}`,
    `- [Changelog](${pageUrl(base, "/docs/changelog.md")}): ${shortDescription(changelogDescription)}`,
    `- [Registry](${pageUrl(base, "/docs/settings/registry.md")}): ${shortDescription(registryDescription)}`,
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
    componentsIndexMarkdown({ origin: base, frontmatter: false }),
    forAgentsMarkdown({ origin: base, frontmatter: false }),
    changelogMarkdown({ origin: base, frontmatter: false }),
    registryMarkdown({ origin: base, frontmatter: false }),
    ...foundationDocs.map((doc) =>
      foundationDocToMarkdown(doc, { origin: base, frontmatter: false })
    ),
    ...sortedComponentDocs().map((doc) =>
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
