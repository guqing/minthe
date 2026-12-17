import { TableDemo } from "@/components/examples/table-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "table",
  title: "Table",
  description:
    "语义数据表：TableHeader/Body/Footer、TableRow、TableHead、TableCell 和 TableCaption；Base UI 没有 table entry，这里用原生 table 加 Mentha token。",
  group: "Navigation",
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "Table 外层包一层带边框和圆角的横向滚动容器；表头使用 13px meta 样式，正文 14px，表尾使用 muted 底色。",
      render: <TableDemo />,
      code: `<Table>
  <TableCaption>Monthly API usage by plan</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Plan</TableHead>
      <TableHead>Requests</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Starter</TableCell>
      <TableCell>10,000</TableCell>
      <TableCell><Badge variant="success" size="small">Active</Badge></TableCell>
    </TableRow>
    <TableRow data-state="selected">
      <TableCell>Growth</TableCell>
      <TableCell>100,000</TableCell>
      <TableCell><Badge variant="info" size="small">Current</Badge></TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell>Total</TableCell>
      <TableCell>110,000</TableCell>
      <TableCell />
    </TableRow>
  </TableFooter>
</Table>`,
    },
  ],
  anatomy: `<Table>
  <TableCaption>Usage</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Plan</TableHead>
      <TableHead>Requests</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Starter</TableCell>
      <TableCell>10,000</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell>Total</TableCell>
      <TableCell>10,000</TableCell>
    </TableRow>
  </TableFooter>
</Table>`,
  props: [
    {
      part: "Table",
      props: [
        {
          name: "className",
          type: "string",
          description: "传给内部 <table> 的布局类；外层容器固定边框、圆角、卡片底色和横向滚动。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "TableCaption、TableHeader、TableBody、TableFooter 等。",
        },
      ],
    },
    {
      part: "TableHeader / TableBody / TableFooter",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "只接受布局类；表头底边、表尾顶边和 muted 底色由组件控制，表体行悬停高亮也在这里。",
        },
      ],
    },
    {
      part: "TableRow",
      props: [
        {
          name: "data-state",
          type: '"selected"',
          description: "设置 selected 时整行使用 accent 底色。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；每行底部 1px 分隔线由组件控制。",
        },
      ],
    },
    {
      part: "TableHead",
      props: [
        {
          name: "variant",
          type: '"column" | "row"',
          default: '"column"',
          description:
            "column 为 13px meta、muted 色、不换行；row 为行标题使用 14px 正文、前景色、可换行。",
        },
        {
          name: "scope",
          type: '"col" | "row"',
          description: "列标题用 col，行标题配合 variant=\"row\" 使用 row。",
        },
      ],
    },
    {
      part: "TableCell",
      props: [
        {
          name: "colSpan",
          type: "number",
          description: "合并单元格时使用原生 colSpan。",
        },
        {
          name: "scope",
          type: '"col" | "row"',
          description: "需要行标题单元格时优先改用 TableHead variant=\"row\"。",
        },
      ],
    },
    {
      part: "TableCaption",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "表格标题，渲染为 <caption>，同时作为表格的可访问名称。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "移入表格内的链接、按钮或选中控件" },
    { keys: "—", action: "静态表格没有自定义快捷键，按浏览器默认方式浏览" },
  ],
  stylingHooks: [
    { name: 'data-slot="table-container"', description: "带边框、圆角和 overflow-x-auto 的外层容器。" },
    { name: 'data-slot="table"', description: "table 元素。" },
    { name: 'data-slot="table-header"', description: "thead 元素。" },
    { name: 'data-slot="table-body"', description: "tbody 元素。" },
    { name: 'data-slot="table-footer"', description: "tfoot 元素，muted 底色。" },
    { name: 'data-slot="table-row"', description: "tr 元素。" },
    { name: 'data-slot="table-head"', description: "th 元素；带 data-variant=\"column\" | \"row\"。" },
    { name: 'data-slot="table-cell"', description: "td 元素。" },
    { name: 'data-slot="table-caption"', description: "caption 元素。" },
    { name: 'data-state="selected"', description: "选中行使用 accent 底色。" },
  ],
  classNameContract: [
    {
      part: "Table",
      accepts: "width, min-w-*, max-w-*, margin, placement",
      guidance:
        "只改表格自身的布局类；外层容器边框、圆角和背景由组件控制。需要控制整体宽度时在外面包一层 div。",
    },
    {
      part: "TableHeader / TableBody / TableFooter",
      accepts: "layout classes only",
      guidance: "不要改颜色、边框粗细或字体。",
    },
    {
      part: "TableHead",
      accepts: "width, padding, text-left/center/right, whitespace-*",
      guidance:
        "字号、字重和颜色由 variant 控制：列标题默认 column（meta/muted/不换行），行标题用 variant=\"row\"（正文/前景色/可换行），不要用 className 覆盖视觉样式。",
    },
    {
      part: "TableCell",
      accepts: "width, padding, text-left/center/right, vertical-align",
      guidance: "字号、前景色由组件控制。",
    },
    {
      part: "TableRow",
      accepts: "layout classes only",
      guidance: "选中态用 data-state=\"selected\"，不要用 className 写背景色。",
    },
  ],
  accessibility: [
    "使用原生 table/thead/tbody/tfoot/tr/th/td 结构；提供 TableCaption 或 aria-label 作为表格名称。",
    "列标题使用 TableHead（默认 variant=\"column\"）；需要行标题时应使用 <TableHead scope=\"row\" variant=\"row\">，不要用 td 冒充或靠 className 改样式。",
    "表格容器允许横向滚动，避免在窄屏下挤压列内容；重要操作按钮仍可通过 Tab 聚焦。",
    "选中行只设置 data-state=\"selected\" 作为视觉提示，业务状态同时体现在单元格文本或 Badge 中。",
    "不要在 TableCell 里手写 div 网格破坏原生表格语义；复杂内容用 DocsTable。",
  ],
  gotchas: [
    "Table 外层容器总是带边框、圆角和卡片底色；如果只需要无边框布局，请直接使用原生 table 或调整外层容器。",
    "TableHeader/TableBody 的 hover 和最后一行去底边依赖 [&>tr] 选择器，TableRow 必须是直接子元素。",
    "TableHead 默认 13px meta 和 muted 色；行标题用 variant=\"row\"，不要用 className 传 text-body text-foreground 覆盖视觉样式。",
    "需要 badge、链接、可复制值和分页时优先用 DocsTable，而不是在每个单元格里重复拼装。",
  ],
  patterns: [
    {
      title: "Summary table",
      description: "表尾放合计行；状态列使用 Badge，主行动作仍放在表格外的按钮区。",
      render: <TableDemo />,
      code: `<Table>
  <TableCaption>Monthly API usage by plan</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Plan</TableHead>
      <TableHead>Requests</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Starter</TableCell>
      <TableCell>10,000</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    },
    {
      title: "Selected row",
      description: "用 data-state=\"selected\" 表示当前选中行，配合 aria-selected 或附近文本说明选择状态。",
      render: <TableDemo />,
      code: `<TableRow data-state="selected">
  <TableCell>Growth</TableCell>
  <TableCell>100,000</TableCell>
</TableRow>`,
    },
  ],
})
