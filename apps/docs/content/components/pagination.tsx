import { PaginationDefaultDemo } from "@/components/examples/pagination/default"
import { PaginationSummaryDemo } from "@/components/examples/pagination/summary"
import { PaginationControlledDemo } from "@/components/examples/pagination/controlled"
import { PaginationDisabledDemo } from "@/components/examples/pagination/disabled"
import { PaginationListFooterDemo } from "@/components/examples/pagination/list-footer"
import { PaginationLongResultSetDemo } from "@/components/examples/pagination/long-result-set"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "pagination",
  title: "Pagination",
  description:
    "语义 <nav> 分页控件：编号页码、上一页/下一页按钮和 aria-live 计数；远距离页码折叠为省略号。",
  group: "Components",
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "非受控时用 defaultPage 指定初始页；点按页码、上一页和下一页会更新当前页与 live 计数。",
      render: <PaginationDefaultDemo />,
      code: exampleSources["pagination/default"],
    },
    {
      id: "summary",
      title: "Item summary",
      description:
        "传入 totalItems 和 pageSize 后，计数区从 Page X of Y 变成 Showing X–Y of N。",
      render: <PaginationSummaryDemo />,
      code: exampleSources["pagination/summary"],
    },
    {
      id: "controlled",
      title: "Controlled",
      description:
        "传 page 和 onPageChange 来接管当前页；当前页始终会被限制在有效范围内，并在下方显示选中页码。",
      render: <PaginationControlledDemo />,
      code: exampleSources["pagination/controlled"],
    },
    {
      id: "disabled",
      title: "Disabled",
      description:
        "disabled 会禁用页码、上一页和下一页按钮，同时保留计数区展示。",
      render: <PaginationDisabledDemo />,
      code: exampleSources["pagination/disabled"],
    },
  ],
  anatomy: `<Pagination page={page} pageCount={8} totalItems={80} pageSize={10} onPageChange={setPage}>
  <nav aria-label="Pagination">
    <span role="status" aria-live="polite">Showing 21–30 of 80</span>
    <Button variant="ghost" size="small">Previous</Button>
    <ul>
      <li><Button aria-label="Page 1">1</Button></li>
      <li><span aria-hidden="true">…</span></li>
      <li><Button aria-current="page" aria-label="Page 3">3</Button></li>
    </ul>
    <Button variant="ghost" size="small">Next</Button>
  </nav>
</Pagination>`,
  props: [
    {
      part: "Pagination",
      props: [
        {
          name: "page / defaultPage",
          type: "number",
          default: "1",
          description: "受控或非受控的当前页码，从 1 开始。",
        },
        {
          name: "pageCount",
          type: "number",
          description: "必填。总页数，小于 1 时按 1 处理。",
        },
        {
          name: "onPageChange",
          type: "(page: number) => void",
          description: "用户请求切换页码时触发；范围外的值会被夹紧。",
        },
        {
          name: "siblingCount",
          type: "number",
          default: "1",
          description: "当前页左右各保留的页码数；超出部分折叠为省略号。",
        },
        {
          name: "totalItems",
          type: "number",
          description: "可选。与 pageSize 一起决定统计文案。",
        },
        {
          name: "pageSize",
          type: "number",
          description: "可选。每页条数；参与 Showing X–Y of N 计算。",
        },
        {
          name: "showSummary",
          type: "boolean",
          default: "true",
          description: "是否显示 live 计数区。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用所有分页按钮。",
        },
        {
          name: "previousLabel / nextLabel",
          type: "ReactNode",
          default: '"Previous" / "Next"',
          description: "上一页、下一页的可见文字。",
        },
        {
          name: "navLabel",
          type: "string",
          default: '"Pagination"',
          description: "没有传 aria-label 时的导航标签。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在上一页、页码、下一页之间移动" },
    { keys: "Enter / Space", action: "激活聚焦的按钮并切换页码" },
  ],
  stylingHooks: [
    { name: 'data-slot="pagination"', description: "导航根元素 <nav>。" },
    { name: 'data-slot="pagination-summary"', description: "aria-live 计数区。" },
    { name: 'data-slot="pagination-controls"', description: "按钮组容器。" },
    { name: 'data-slot="pagination-list"', description: "页码列表。" },
    { name: 'data-component="pagination-previous"', description: "上一页按钮（保留底层 Button 的 data-slot=\"button\"）。" },
    { name: 'data-component="pagination-next"', description: "下一页按钮（保留底层 Button 的 data-slot=\"button\"）。" },
    { name: 'data-component="pagination-page"', description: "页码按钮（保留底层 Button 的 data-slot=\"button\"）；当前页带 aria-current=\"page\"。" },
    { name: 'data-slot="pagination-ellipsis"', description: "省略号占位，aria-hidden。" },
  ],
  classNameContract: [
    {
      part: "Pagination",
      accepts: "width, max-w-*, margin, justify-*, gap-*",
      guidance: "只改整体布局和宽度；按钮颜色、圆角、尺寸沿用 Button。",
    },
    {
      part: "pagination-summary",
      accepts: "margin, placement",
      guidance: "字号、颜色和 tabular-nums 固定。",
    },
  ],
  accessibility: [
    "根元素是带 aria-label 的语义 <nav>；默认名称 Pagination，可传 navLabel 或 aria-label 覆盖。",
    "当前页按钮设置 aria-current=\"page\"，并用 secondary variant 区分。",
    "页码按钮的可访问名称是 Page N；省略号 aria-hidden，不进入可访问名称。",
    "计数区是 role=\"status\" + aria-live=\"polite\"，翻页后告知辅助技术当前页或条目范围。",
    "首页的上一页和末页的下一页使用原生 disabled，不保留无效的焦点目标。",
  ],
  gotchas: [
    "受控时只传 page 不传 onPageChange 会锁住页码；务必同时接管回调。",
    "page 超出 1..pageCount 时会被夹紧显示，但不会自动回调 onPageChange。",
    "统计文案只在 totalItems 与 pageSize 同时提供时切换为 Showing X–Y of N；否则显示 Page X of Y。",
    "pageCount 为 1 时仍渲染单页按钮和禁用的上一页/下一页；pageCount 为 0 会按 1 处理。",
  ],
  patterns: [
    {
      title: "List footer",
      description:
        "把 Pagination 放在列表或表格底部；有总条数时同时传 totalItems 和 pageSize。",
      render: <PaginationListFooterDemo />,
      code: exampleSources["pagination/list-footer"],
    },
    {
      title: "Long result set",
      description:
        "页数较多时保持默认 siblingCount，当前页两侧各一页，其余折叠成省略号。",
      render: <PaginationLongResultSetDemo />,
      code: exampleSources["pagination/long-result-set"],
    },
  ],
})
