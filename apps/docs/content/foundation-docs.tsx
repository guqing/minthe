import type { ReactNode } from "react"

export type FoundationDoc = {
  slug: string
  title: string
  description: string
  content: ReactNode
  markdown: string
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
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left text-body">
        <thead className="bg-muted text-meta text-muted-foreground">
          <tr>
            {head.map((cell) => (
              <th key={cell} className="px-3 py-2 font-medium">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-t border-border">
              {row.map((cell) => (
                <td key={String(cell)} className="px-3 py-2">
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

export const foundationDocs: FoundationDoc[] = [
  {
    slug: "color",
    title: "Color",
    description: colorDescription,
    content: (
      <Table
        head={["Token", "Mentha 来源", "Light", "Dark"]}
        rows={colorRows}
      />
    ),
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
    content: (
      <Table
        head={["Class", "Size / line", "Weight"]}
        rows={typeRows}
      />
    ),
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
    content: (
      <Table head={["Class", "Value", "Use"]} rows={radiusRows} />
    ),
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
    content: (
      <Table head={["Class", "Use"]} rows={shadowRows} />
    ),
    markdown: foundationMarkdown(
      "Shadows",
      shadowsDescription,
      ["Class", "Use"],
      shadowRows
    ),
  },
]
