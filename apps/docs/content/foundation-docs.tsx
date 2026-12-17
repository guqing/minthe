import type { ReactNode } from "react"
import {
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
} from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@minthe/ui/alert"
import { ColorPalette, type ColorPaletteItem } from "@minthe/ui/color-palette"
import { cn } from "@minthe/ui/cn"
import { Heading } from "@/components/docs-heading"
import { PreviewCard } from "@/components/preview-card"
import { TokenPlayground } from "@/components/foundations/token-playground"

export type FoundationDoc = {
  slug: string
  title: string
  description: string
  sections: { id: string; label: string }[]
  content: ReactNode
  markdown: string
}

type SemanticToken = {
  token: string
  source: string
  light: string
  dark: string
}

const colorRows = [
  ["background", "surface-main-surface-0", "#F9F9F9", "#191919"],
  ["foreground", "text-main-strong", "#202020", "#FFFFFF"],
  ["card", "surface-main-surface-1", "#FCFCFC", "#1F1F1F"],
  ["popover", "surface-main-surface-3", "#FFFFFF", "#2A2A2A"],
  ["primary", "surface-main-inverse", "#111111", "#FCFCFC"],
  ["secondary", "surface-main-surface-2", "#FFFFFF", "#262626"],
  ["muted", "surface-main-surface-sunken-1", "#F0F0F0", "#000000"],
  ["accent", "surface-hover-base", "#00000005", "#FFFFFF14"],
  ["border / input", "stroke-main-base", "#E8E8E8", "#333333"],
  ["ring / brand", "stroke-brand-focus", "#4CBBA5", "#4CBBA5"],
  ["icon", "icon-main-base", "#8D8D8D", "#A3A3A3"],
  ["destructive", "alert destructive", "#B42318", "#FDA29B"],
]

const surfaceTokens: SemanticToken[] = [
  { token: "background", source: "surface-main-surface-0", light: "#F9F9F9", dark: "#191919" },
  { token: "card", source: "surface-main-surface-1", light: "#FCFCFC", dark: "#1F1F1F" },
  { token: "surface-raised", source: "surface-main-surface-2", light: "#FFFFFF", dark: "#262626" },
  { token: "surface-overlay", source: "surface-main-surface-3", light: "#FFFFFF", dark: "#2A2A2A" },
  { token: "muted", source: "surface-main-surface-sunken-1", light: "#F0F0F0", dark: "#000000" },
  { token: "surface-sunken", source: "surface-main-surface-sunken-2", light: "#E8E8E8", dark: "#000000" },
  { token: "primary", source: "surface-main-inverse", light: "#111111", dark: "#FCFCFC" },
  { token: "brand", source: "surface-brand-base", light: "#4CBBA5", dark: "#4CBBA5" },
]

const textTokens: SemanticToken[] = [
  { token: "foreground", source: "text-main-strong", light: "#202020", dark: "#FFFFFF" },
  { token: "muted-foreground", source: "text-main-base", light: "#4A4A4A", dark: "#B3B3B3" },
  { token: "weak", source: "text-main-weak", light: "#707070", dark: "#8D8D8D" },
  { token: "icon", source: "icon-main-base", light: "#8D8D8D", dark: "#A3A3A3" },
  { token: "icon-muted", source: "icon-main-weak", light: "#BBBBBB", dark: "#737373" },
  { token: "icon-subtle", source: "icon-main-weaker", light: "#D9D9D9", dark: "#525252" },
  { token: "primary-foreground", source: "text-main-on-inverse", light: "#FCFCFC", dark: "#202020" },
  { token: "brand-foreground", source: "text-main-on-brand", light: "#0B0B0B", dark: "#0B0B0B" },
]

const strokeTokens: SemanticToken[] = [
  { token: "border", source: "stroke-main-base", light: "#E8E8E8", dark: "#333333" },
  { token: "input", source: "stroke-main-base", light: "#E8E8E8", dark: "#333333" },
  { token: "stroke-strong", source: "stroke-main-strong", light: "#A3A3A3", dark: "#737373" },
  { token: "stroke-stronger", source: "stroke-main-stronger", light: "#737373", dark: "#525252" },
  { token: "ring", source: "stroke-brand-focus", light: "#4CBBA5", dark: "#4CBBA5" },
]

const brandAlertTokens: SemanticToken[] = [
  { token: "brand", source: "surface-brand-base", light: "#4CBBA5", dark: "#4CBBA5" },
  { token: "ring", source: "stroke-brand-focus", light: "#4CBBA5", dark: "#4CBBA5" },
  { token: "destructive", source: "text-alert-destructive", light: "#B42318", dark: "#FDA29B" },
  { token: "success", source: "text-alert-success", light: "#027A48", dark: "#75E0A7" },
  { token: "warning", source: "text-alert-warning", light: "#B54708", dark: "#FEC84B" },
  { token: "info", source: "text-alert-info", light: "#175CD3", dark: "#84CAFF" },
]

const typeRows = [
  ["text-title", "32 / 44", "600"],
  ["text-heading", "24 / 32", "600"],
  ["text-subheading", "18 / 28", "600"],
  ["text-heading-sm", "16 / 24", "600"],
  ["text-body-lg-strong", "15 / 24", "500"],
  ["text-body-lg", "15 / 24", "400"],
  ["text-label", "14 / 20", "500"],
  ["text-body", "14 / 20", "400"],
  ["text-meta", "13 / 20", "500"],
  ["text-meta-sm", "13 / 20", "400"],
  ["text-code", "14 / 20", "500 mono"],
  ["text-code-sm", "13 / 20", "500 mono"],
]

const typeSpecimens: {
  className: string
  sample: string
  size: string
  weight: string
  mono?: boolean
}[] = [
  { className: "text-title", sample: "Page title", size: "32 / 44", weight: "600" },
  { className: "text-heading", sample: "Section heading", size: "24 / 32", weight: "600" },
  { className: "text-subheading", sample: "Group heading", size: "18 / 28", weight: "600" },
  { className: "text-heading-sm", sample: "Small heading", size: "16 / 24", weight: "600" },
  { className: "text-body-lg-strong", sample: "Strong body copy", size: "15 / 24", weight: "500" },
  { className: "text-body-lg", sample: "Docs and dialog body copy", size: "15 / 24", weight: "400" },
  { className: "text-label", sample: "Field label and button", size: "14 / 20", weight: "500" },
  { className: "text-body", sample: "Default app text", size: "14 / 20", weight: "400" },
  { className: "text-meta", sample: "Badge and metadata", size: "13 / 20", weight: "500" },
  { className: "text-meta-sm", sample: "Caption and helper text", size: "13 / 20", weight: "400" },
  { className: "text-code", sample: "const radius = 6", size: "14 / 20", weight: "500 mono", mono: true },
  { className: "text-code-sm", sample: "pnpm add @minthe/ui", size: "13 / 20", weight: "500 mono", mono: true },
]

const radiusRows = [
  ["rounded-sm", "4px", "徽章、目录行、小零件"],
  ["rounded-md", "6px", "按钮、输入、选择器"],
  ["rounded-lg", "8px", "卡片、弹层"],
  ["rounded-xl", "10px", "对话框、抽屉、表格容器"],
]

const shadowRows = [
  ["shadow-weak", "控件和卡片静止态"],
  ["shadow-base", "Popover、菜单、选择器"],
  ["shadow-strong", "对话框"],
  ["shadow-stronger", "抽屉和大型浮层"],
  ["shadow-toast", "Toast，与 stronger 同层"],
]

function Table({
  head,
  rows,
}: {
  head: string[]
  rows: (string | number)[][]
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-weak">
      <table className="w-full text-left text-body">
        <thead className="bg-muted text-meta text-muted-foreground">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-3 py-2">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-t border-border">
              {row.map((cell, index) => (
                <td
                  key={`${index}-${String(cell)}`}
                  className={cn(
                    "px-3 py-2 align-top",
                    index === 0 &&
                      "font-mono text-code-sm whitespace-nowrap text-foreground"
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <Heading as="h2" id={id}>
        {title}
      </Heading>
      {children}
    </section>
  )
}

function SemanticSwatches({ items }: { items: SemanticToken[] }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.token}
          className="flex items-center gap-3 rounded-lg border border-border bg-card p-2 shadow-weak"
        >
          <span
            aria-hidden="true"
            className="size-10 shrink-0 rounded-md border border-border"
            style={{ backgroundColor: `var(--${item.token})` }}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <div className="flex items-baseline justify-between gap-2">
              <code className="truncate font-mono text-code-sm text-foreground">
                {item.token}
              </code>
              <span className="truncate font-mono text-code-sm text-muted-foreground">
                {item.source}
              </span>
            </div>
            <div className="flex flex-wrap gap-x-3 text-meta-sm text-muted-foreground">
              <span>Light {item.light}</span>
              <span>Dark {item.dark}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

const scaleSteps = [6, 12, 20, 28, 36, 44, 52, 60, 68, 76, 86, 100]

function buildScale(name: "gray" | "brand"): ColorPaletteItem[] {
  return scaleSteps.map((percent, index) => ({
    name: `${name}-${index + 1}`,
    value: `step ${index + 1}`,
    color: `color-mix(in oklch, var(${name === "gray" ? "--foreground" : "--brand"}) ${percent}%, var(--background))`,
    description: `${percent}%`,
  }))
}

function markdownTable(head: string[], rows: (string | number)[][]) {
  const escape = (cell: string | number) =>
    String(cell).replace(/\|/g, "\\|").replace(/\n/g, " ")
  return [
    `| ${head.join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(escape).join(" | ")} |`),
  ].join("\n")
}

function foundationMarkdown(
  title: string,
  description: string,
  head: string[],
  rows: (string | number)[][]
) {
  return `# ${title}\n\n${description}\n\n${markdownTable(head, rows)}`
}

const colorDescription =
  "每个颜色 token 只有一个职责。先选表面，再选它上面的文字和线条。公开名称使用 shadcn 语义 token，Mentha 原始 scale 只存在于 tokens.css。"
const typographyDescription =
  "一个类同时决定字号、行高、字距和字重。按角色选类，不要再叠 font-medium 或 font-semibold。"
const radiusDescription =
  "圆角由 --radius: 6px 一个输入控制。控件和小零件用 rounded-sm / md，大表面用 box 半径。"
const shadowsDescription =
  "阴影把部件抬离页面。每个类叠加同样的几层，暗色只换 part，不写 dark: 变体。"

const colorContent = (
  <>
    <Section id="preview" title="Token preview">
      <TokenPlayground />
    </Section>

    <Section id="surfaces" title="Surfaces">
      <p className="max-w-prose text-body text-muted-foreground">
        页面、卡片、字段和浮层使用不同的表面 token。先确定层级，再在其上放文字和控件。
      </p>
      <SemanticSwatches items={surfaceTokens} />
    </Section>

    <Section id="text" title="Text and icons">
      <p className="max-w-prose text-body text-muted-foreground">
        文字和图标共用同样的强调层级：strong、base、weak，另加三档图标专用灰色。
      </p>
      <SemanticSwatches items={textTokens} />
    </Section>

    <Section id="strokes" title="Strokes">
      <p className="max-w-prose text-body text-muted-foreground">
        边框默认 0.5px 发丝线；强边框用于聚焦态和需要强调的边界。
      </p>
      <SemanticSwatches items={strokeTokens} />
    </Section>

    <Section id="brand-alerts" title="Brand and alerts">
      <p className="max-w-prose text-body text-muted-foreground">
        brand 只用于品牌强调和选中态；四种 alert 颜色各自绑定 surface、text、icon 和 border。
      </p>
      <SemanticSwatches items={brandAlertTokens} />
    </Section>

    <Section id="alerts" title="Alerts">
      <PreviewCard surface="plain">
        <div className="flex w-full max-w-xl flex-col gap-3">
          <Alert>
            <Info />
            <AlertTitle>Default alert</AlertTitle>
            <AlertDescription>
              <span className="text-foreground">
                Use for neutral notes and context.
              </span>
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>Deployment failed</AlertTitle>
            <AlertDescription>
              <span className="text-foreground">
                Check the build logs before retrying.
              </span>
            </AlertDescription>
          </Alert>
          <Alert variant="success">
            <CircleCheck />
            <AlertTitle>Published</AlertTitle>
            <AlertDescription>
              <span className="text-foreground">
                Readers can see the new version now.
              </span>
            </AlertDescription>
          </Alert>
          <Alert variant="warning">
            <TriangleAlert />
            <AlertTitle>Needs review</AlertTitle>
            <AlertDescription>
              <span className="text-foreground">
                Two links point to missing pages.
              </span>
            </AlertDescription>
          </Alert>
          <Alert variant="info">
            <Info />
            <AlertTitle>New version</AlertTitle>
            <AlertDescription>
              <span className="text-foreground">
                A component update is available.
              </span>
            </AlertDescription>
          </Alert>
        </div>
      </PreviewCard>
    </Section>

    <Section id="scales" title="Scales">
      <p className="max-w-prose text-body text-muted-foreground">
        gray 与 brand 各自提供 12 阶。步骤 1 最接近背景，12 最强；暗色模式自动反转亮度。
      </p>
      <ColorPalette
        title="gray"
        description="12-step neutral scale"
        colors={buildScale("gray")}
      />
      <ColorPalette
        title="brand"
        description="12-step brand scale"
        colors={buildScale("brand")}
      />
    </Section>

    <Section id="tokens" title="Token reference">
      <Table
        head={["Token", "Mentha 来源", "Light", "Dark"]}
        rows={colorRows}
      />
    </Section>
  </>
)

const typographyContent = (
  <>
    <Section id="scale" title="Scale">
      <PreviewCard previewClassName="items-stretch justify-start p-6 sm:p-8">
        <div className="flex w-full flex-col">
          {typeSpecimens.map((specimen) => (
            <div
              key={specimen.className}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border py-3 first:pt-0 last:border-b-0 last:pb-0"
            >
              <span
                className={cn(
                  specimen.className,
                  specimen.mono && "font-mono",
                  "text-foreground"
                )}
              >
                {specimen.sample}
              </span>
              <span className="flex shrink-0 items-baseline gap-3">
                <code className="font-mono text-code-sm text-foreground">
                  {specimen.className}
                </code>
                <span className="text-meta-sm text-muted-foreground">
                  {specimen.size} · {specimen.weight}
                </span>
              </span>
            </div>
          ))}
        </div>
      </PreviewCard>
    </Section>

    <Section id="tokens" title="Token reference">
      <Table head={["Class", "Size / line", "Weight"]} rows={typeRows} />
    </Section>
  </>
)

const radiusContent = (
  <>
    <Section id="scale" title="Scale">
      <PreviewCard>
        <div className="flex flex-wrap items-end justify-center gap-8">
          {radiusRows.map(([className, value, use]) => (
            <div
              key={className}
              className="flex flex-col items-center gap-2 text-center"
            >
              <div
                className={cn(
                  "size-24 border border-border bg-card shadow-weak",
                  className
                )}
              />
              <code className="font-mono text-code-sm text-foreground">
                {className}
              </code>
              <span className="max-w-28 text-meta-sm text-muted-foreground">
                {value} · {use}
              </span>
            </div>
          ))}
        </div>
      </PreviewCard>
    </Section>

    <Section id="tokens" title="Token reference">
      <Table head={["Class", "Value", "Use"]} rows={radiusRows} />
    </Section>
  </>
)

const shadowsContent = (
  <>
    <Section id="scale" title="Scale">
      <PreviewCard surface="plain">
        <div className="grid w-full gap-6 sm:grid-cols-2">
          {shadowRows.map(([className, use]) => (
            <div
              key={className}
              className={cn(
                "flex flex-col gap-1 rounded-lg bg-card p-4",
                className
              )}
            >
              <code className="font-mono text-code-sm text-foreground">
                {className}
              </code>
              <span className="text-meta-sm text-muted-foreground">{use}</span>
            </div>
          ))}
        </div>
      </PreviewCard>
    </Section>

    <Section id="tokens" title="Token reference">
      <Table head={["Class", "Use"]} rows={shadowRows} />
    </Section>
  </>
)

export const foundationDocs: FoundationDoc[] = [
  {
    slug: "color",
    title: "Color",
    description: colorDescription,
    sections: [
      { id: "overview", label: "Overview" },
      { id: "preview", label: "Token preview" },
      { id: "surfaces", label: "Surfaces" },
      { id: "text", label: "Text and icons" },
      { id: "strokes", label: "Strokes" },
      { id: "brand-alerts", label: "Brand and alerts" },
      { id: "alerts", label: "Alerts" },
      { id: "scales", label: "Scales" },
      { id: "tokens", label: "Token reference" },
    ],
    content: colorContent,
    markdown: foundationMarkdown(
      "Color",
      colorDescription,
      ["Token", "Mentha 来源", "Light", "Dark"],
      colorRows
    ),
  },
  {
    slug: "typography",
    title: "Typography",
    description: typographyDescription,
    sections: [
      { id: "overview", label: "Overview" },
      { id: "scale", label: "Scale" },
      { id: "tokens", label: "Token reference" },
    ],
    content: typographyContent,
    markdown: foundationMarkdown(
      "Typography",
      typographyDescription,
      ["Class", "Size / line", "Weight"],
      typeRows
    ),
  },
  {
    slug: "radius",
    title: "Radius",
    description: radiusDescription,
    sections: [
      { id: "overview", label: "Overview" },
      { id: "scale", label: "Scale" },
      { id: "tokens", label: "Token reference" },
    ],
    content: radiusContent,
    markdown: foundationMarkdown(
      "Radius",
      radiusDescription,
      ["Class", "Value", "Use"],
      radiusRows
    ),
  },
  {
    slug: "shadows",
    title: "Shadows",
    description: shadowsDescription,
    sections: [
      { id: "overview", label: "Overview" },
      { id: "scale", label: "Scale" },
      { id: "tokens", label: "Token reference" },
    ],
    content: shadowsContent,
    markdown: foundationMarkdown(
      "Shadows",
      shadowsDescription,
      ["Class", "Use"],
      shadowRows
    ),
  },
]
