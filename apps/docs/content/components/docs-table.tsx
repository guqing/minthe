import {
  DocsTableDemo,
  DocsTablePagerDemo,
} from "@/components/examples/docs-table-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "docs-table",
  title: "Docs table",
  description:
    "文档内容表：原生 table 基础上支持表头行与行标题列、Badge、Link、可复制值，以及可选的基于 Pagination 的分页器。",
  group: "Navigation",
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "列和行用数据描述；rowHeader 把第一列渲染成 th scope=\"row\"。单元格对象支持 text、badge、link、copyable 四种内容。",
      render: <DocsTableDemo />,
      code: `const columns = [
  { key: "field", header: "Field" },
  { key: "type", header: "Type" },
  { key: "status", header: "Status" },
  { key: "reference", header: "Reference" },
  { key: "example", header: "Example", align: "right" },
]

const rows = [
  {
    id: "cursor",
    cells: {
      field: "cursor",
      type: "string",
      status: { badge: { label: "Optional", variant: "outline" } },
      reference: {
        link: { href: "/docs/pagination", label: "Pagination guide" },
      },
      example: { copyable: "eyJwYWdlIjoyfQ", copyLabel: "Copy cursor" },
    },
  },
]

<DocsTable columns={columns} rows={rows} rowHeader caption="Request fields" />`,
    },
    {
      id: "pager",
      title: "Optional pager",
      description:
        "传入 pageSize 后按页切片行，并在底部显示 Pagination；pageCount 大于 1 时才渲染分页器。",
      render: <DocsTablePagerDemo />,
      code: `<DocsTable
  columns={pagerColumns}
  rows={pagerRows}
  rowHeader
  pageSize={2}
  caption="Environment variables"
/>`,
    },
  ],
  anatomy: `<DocsTable
  columns={[{ key: "field", header: "Field" }]}
  rows={[
    {
      id: "cursor",
      cells: {
        field: {
          text: "cursor",
          badge: { label: "Optional", variant: "outline" },
          link: { href: "/docs/pagination", label: "Pagination guide" },
          copyable: "abc123",
        },
      },
    },
  ]}
  rowHeader
  caption="Request fields"
  pageSize={10}
/>`,
  props: [
    {
      part: "DocsTable",
      props: [
        {
          name: "columns",
          type: "DocsTableColumn[]",
          description:
            "必填。每列包含 key、header 和可选 align（left / center / right）。",
        },
        {
          name: "rows",
          type: "DocsTableRow[]",
          description:
            "必填。每行包含可选 id 和按列 key 索引的 cells；单元格可以是 ReactNode 或内容对象。",
        },
        {
          name: "caption",
          type: "ReactNode",
          description: "可选。渲染为 TableCaption，同时作为表格的可访问名称。",
        },
        {
          name: "rowHeader",
          type: "boolean",
          default: "false",
          description:
            "为 true 时第一列渲染为 th scope=\"row\" 与 TableHead variant=\"row\"。",
        },
        {
          name: "emptyMessage",
          type: "ReactNode",
          default: '"No data"',
          description: "rows 为空时显示的跨列占位行。",
        },
        {
          name: "pageSize",
          type: "number",
          description:
            "可选。大于 0 时启用分页切片和底部 pager；总页数大于 1 时显示 Pagination。",
        },
        {
          name: "page / defaultPage",
          type: "number",
          default: "1",
          description: "受控或非受控的当前页。",
        },
        {
          name: "onPageChange",
          type: "(page: number) => void",
          description: "翻页回调；受控模式需要配合 page。",
        },
        {
          name: "onCopy",
          type: "(value: string) => void",
          description: "可复制值成功写入剪贴板后的回调。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；传给根容器。",
        },
      ],
    },
    {
      part: "DocsTableCopyValue",
      props: [
        {
          name: "value",
          type: "string",
          description: "必填。以 mono 代码片显示并可复制的值。",
        },
        {
          name: "copyLabel",
          type: "string",
          default: '`Copy ${value}`',
          description: "复制按钮未复制状态下的 aria-label。",
        },
        {
          name: "onCopy",
          type: "(value: string) => void",
          description: "复制成功回调。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在链接、复制按钮和分页按钮之间移动" },
    { keys: "Enter / Space", action: "激活链接、复制当前值或切换页码" },
    { keys: "Tab", action: "在 Pagination 内移动并读取 aria-live 计数" },
  ],
  stylingHooks: [
    { name: 'data-slot="docs-table"', description: "根容器。" },
    { name: 'data-slot="docs-table-pager"', description: "底部分页器容器。" },
    { name: 'data-slot="docs-table-cell-content"', description: "单元格对象内容的 flex 容器。" },
    { name: 'data-slot="docs-table-cell-text"', description: "单元格 text 字段。" },
    { name: 'data-slot="docs-table-copyable"', description: "可复制值容器。" },
    { name: 'data-slot="docs-table-copyable-value"', description: "mono 代码片。" },
    { name: 'data-component="docs-table-copy-button"', description: "复制按钮（保留底层 Button 的 data-slot=\"button\"）；复制成功后 aria-label 变为 Copied。" },
    { name: "table data-slots", description: "内部沿用 Table 的 table-container / table / table-head / table-cell 等槽。" },
  ],
  classNameContract: [
    {
      part: "DocsTable",
      accepts: "width, max-w-*, margin, placement, gap-*",
      guidance: "只改整体布局；表格边框、单元格内边距和分页器间距固定。",
    },
    {
      part: "DocsTableCopyValue",
      accepts: "width, max-w-*, margin, placement",
      guidance: "值背景、mono 字号和复制按钮样式由组件控制。",
    },
  ],
  accessibility: [
    "使用原生表格语义；表头行是列标题，rowHeader 为 true 时第一列是 th scope=\"row\" 并使用 TableHead variant=\"row\"。",
    "复制按钮的可访问名称默认为 Copy <value>，复制成功后切换为 Copied，让状态可被读出。",
    "复制失败时不会错误提示成功；onCopy 只在写入剪贴板成功后触发。",
    "链接使用 Link 组件保留 href；外链沿用 external 属性与图标。",
    "分页器复用 Pagination 的 nav 标签、aria-current 和 aria-live 计数。",
    "Badge 只作补充信息时，单元格仍保留可读文本或链接名称，不依赖颜色表达含义。",
  ],
  gotchas: [
    "复制依赖 navigator.clipboard.writeText，需要安全上下文（HTTPS 或 localhost）以及浏览器剪贴板权限。",
    "单元格传普通对象时会被识别为内容对象；需要渲染自定义 React 元素时直接传 ReactNode，不要用普通对象包一层。",
    "pageSize 未传、为 0 或小于 0 时不会切片也不会渲染分页器。",
    "rowHeader 只影响第一列；行标题单元格默认使用 TableHead variant=\"row\" 的 14px 正文样式，{ text } 会渲染成普通 span 而不是 mono。需要 mono 字段名时直接传 ReactNode，例如 <code className=\"font-mono text-code-sm\">cursor</code>。",
  ],
  patterns: [
    {
      title: "API parameter table",
      description: "字段名作为行标题，类型和示例保持 mono；状态用 Badge，引用用 Link。",
      render: <DocsTableDemo />,
      code: `<DocsTable
  columns={columns}
  rows={rows}
  rowHeader
  caption="Request fields"
/>`,
    },
    {
      title: "Paged content table",
      description: "行数较多时传 pageSize；Pagination 会自动显示 Showing X–Y of N。",
      render: <DocsTablePagerDemo />,
      code: `<DocsTable
  columns={pagerColumns}
  rows={pagerRows}
  rowHeader
  pageSize={2}
/>`,
    },
  ],
})
