import { ColorPaletteDefaultDemo } from "@/components/examples/color-palette/default"
import { ColorPaletteGridDemo } from "@/components/examples/color-palette/grid"
import { ColorPaletteRowsDemo } from "@/components/examples/color-palette/rows"
import { ColorPaletteCustomColorDemo } from "@/components/examples/color-palette/custom-color"
import { ColorPaletteSemanticTokenTableDemo } from "@/components/examples/color-palette/semantic-token-table"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "color-palette",
  title: "Color palette",
  description:
    "展示颜色样本：grid 是紧凑的填充色块网格，rows 是带标题和说明列的行表格。颜色值通过 props 传入 CSS 颜色或语义 token 变量，组件不硬编码 hex。",
  group: "Components",
  examples: [
    {
      id: "default",
      title: "Default palette",
      description:
        "最小用法：传 title 和颜色列表，默认 grid 布局渲染名称与 CSS 值。",
      render: <ColorPaletteDefaultDemo />,
      code: exampleSources["color-palette/default"],
    },
    {
      id: "grid",
      title: "Grid layout",
      description:
        "grid 按 8rem 最小宽度自动填充，色块、名称和值紧凑排布。",
      render: <ColorPaletteGridDemo />,
      code: exampleSources["color-palette/grid"],
    },
    {
      id: "rows",
      title: "Rows layout",
      description:
        "rows 渲染语义 table；提供 title / description 作为表格上方标题，任意一项带 description 时自动出现 Usage 列。",
      render: <ColorPaletteRowsDemo />,
      code: exampleSources["color-palette/rows"],
    },
    {
      id: "custom-color",
      title: "Custom swatch color",
      description:
        "value 同时作为展示文本和默认填充色；如果 value 不是合法 CSS 颜色，用 color 单独指定填充色。",
      render: <ColorPaletteCustomColorDemo />,
      code: exampleSources["color-palette/custom-color"],
    },
  ],
  anatomy: `<ColorPalette
  layout="rows"
  title="Semantic colors"
  colors={[
    { name: "Brand", value: "var(--brand)", description: "Primary accent" },
  ]}
/>`,
  props: [
    {
      part: "ColorPalette",
      props: [
        {
          name: "colors",
          type: "{ name: string; value: string; color?: string; description?: string }[]",
          description:
            "颜色列表。value 用作显示文本和默认填充色；color 可单独指定填充色，例如显示 --brand 但填充 var(--brand)。",
        },
        {
          name: "layout",
          type: '"grid" | "rows"',
          default: '"grid"',
          description: "紧凑网格或带表头的行表格。",
        },
        {
          name: "title",
          type: "ReactNode",
          description: "可选标题，rows 布局下形成 titled rows table。",
        },
        {
          name: "description",
          type: "ReactNode",
          description: "标题下方的说明文字。",
        },
      ],
    },
    {
      part: "ColorSwatch",
      props: [
        {
          name: "name / value",
          type: "string",
          description: "色块名称和展示值。",
        },
        {
          name: "color",
          type: "string",
          description: "填充色 CSS 值，默认使用 value。",
        },
        {
          name: "description",
          type: "string",
          description: "可选用途说明。",
        },
      ],
    },
  ],
  keys: [{ keys: "—", action: "无键盘交互；表格模式可按键浏览单元格" }],
  stylingHooks: [
    { name: 'data-slot="color-palette"', description: "根元素。" },
    { name: 'data-layout="grid"', description: "当前布局模式。" },
    { name: 'data-slot="color-palette-grid"', description: "网格容器。" },
    { name: 'data-slot="color-swatch"', description: "单个网格色块。" },
    { name: 'data-slot="color-swatch-chip"', description: "填充颜色区。" },
    { name: 'data-slot="color-palette-table"', description: "rows 布局的 table。" },
    { name: 'data-slot="color-palette-chip"', description: "表格行内小色块。" },
  ],
  classNameContract: [
    {
      part: "ColorPalette",
      accepts: "width, max-width, margin, placement",
      guidance: "只改布局。网格列宽、边框和间距由组件决定。",
    },
  ],
  accessibility: [
    "rows 布局使用原生 table、thead 和 scope=\"col\" 表头，读屏器可导航行列。",
    "色块本身带 aria-hidden，颜色名称和值以文字呈现，不依赖视觉颜色传递信息。",
    "网格色块不是按钮，不可点击；需要复制颜色值时在旁边提供可操作控件。",
    "保持文字与背景对比度，深色填充块下方文字在卡片背景上而不是直接叠在色块上。",
  ],
  gotchas: [
    "组件源码不含 hex；展示主题色时传 var(--token)，既遵守 token 约定又自动适配明暗主题。",
    "value 同时用于显示字符串和填充色；如果显示值不是合法 CSS 颜色（例如 \"Brand 500\"），必须额外传 color。",
    "rows 布局的 Usage 列只在至少一项有 description 时出现，避免空白列。",
    "grid 的列宽使用 auto-fill minmax(8rem, 1fr)，窄容器会自动减少列数，不需要手写断点。",
  ],
  patterns: [
    {
      title: "Token grid with usage notes",
      description: "grid 布局同样支持 description；需要快速扫读一组语义色及用途时比表格更紧凑。",
      render: <ColorPaletteSemanticTokenTableDemo />,
      code: exampleSources["color-palette/semantic-token-table"],
    },
  ],
})
