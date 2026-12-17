import {
  ListDemo,
  ListLinksDemo,
} from "@/components/examples/list-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "list",
  title: "List",
  description:
    "语义列表：bullet 用 ul、numbered 用 ol、checked 用 ul 加 CSS 伪元素勾选标记；列表项统一使用 ListItem。",
  group: "Navigation",
  examples: [
    {
      id: "variants",
      title: "Variants",
      description:
        "bullet 和 numbered 使用原生 ::marker 着色；checked 用 CSS ::before/::after 画出 brand 色勾选框。",
      render: <ListDemo />,
      code: `<List variant="bullet">
  <ListItem>Local preview</ListItem>
  <ListItem>Custom domain</ListItem>
</List>
<List variant="numbered">
  <ListItem>Install the CLI</ListItem>
  <ListItem>Publish the docs</ListItem>
</List>
<List variant="checked">
  <ListItem>Published site</ListItem>
  <ListItem>Verified domain</ListItem>
</List>`,
    },
    {
      id: "links",
      title: "Links inside lists",
      description: "列表项里可以放 Link；链接自身的下划线和 15px 字号与列表正文一致。",
      render: <ListLinksDemo />,
      code: `<List variant="bullet">
  <ListItem>
    <Link href="/docs/components/accordion">Accordion</Link> for stacked
    disclosure sections.
  </ListItem>
  <ListItem>
    <Link href="/docs/components/pagination">Pagination</Link> for long result
    sets.
  </ListItem>
</List>`,
    },
  ],
  anatomy: `<List variant="numbered" start={1}>
  <ListItem>First item</ListItem>
  <ListItem>Second item</ListItem>
</List>`,
  props: [
    {
      part: "List",
      props: [
        {
          name: "variant",
          type: '"bullet" | "numbered" | "checked"',
          default: '"bullet"',
          description: "numbered 渲染 <ol>，其余渲染 <ul>；checked 用 CSS 勾选标记。",
        },
        {
          name: "start",
          type: "number",
          description: "仅 numbered 使用，对应 <ol start>。",
        },
        {
          name: "reversed",
          type: "boolean",
          description: "仅 numbered 使用，对应 <ol reversed>。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "List 的直接子元素应是 ListItem，checked 标记只作用于直接子项。",
        },
      ],
    },
    {
      part: "ListItem",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "列表项内容，可以是文本、Link 或嵌套结构。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；最小宽度由组件设置。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "移入列表中的链接或可交互元素" },
    { keys: "—", action: "列表本身不拦截方向键，方向键按浏览器默认滚动页面" },
  ],
  stylingHooks: [
    { name: 'data-slot="list"', description: "ul / ol 根元素。" },
    { name: 'data-slot="list-item"', description: "li 元素。" },
    { name: 'data-variant="bullet|numbered|checked"', description: "列表变体标记。" },
    { name: "marker:text-muted-foreground", description: "bullet / numbered 的标记颜色。" },
    { name: "::before / ::after", description: "checked 列表项的勾选方块和勾。" },
  ],
  classNameContract: [
    {
      part: "List",
      accepts: "width, max-w-*, margin, placement, gap-*",
      guidance:
        "只改布局和间距。list-style、标记颜色和 checked 伪元素由 variant 决定，不要用 className 重设。",
    },
    {
      part: "ListItem",
      accepts: "width, margin, padding, placement",
      guidance: "不要给 ListItem 加 list-style；checked 的缩进由 List 的直接子选择器统一控制。",
    },
  ],
  accessibility: [
    "bullet 与 checked 渲染 <ul>，numbered 渲染 <ol>，屏幕阅读器可以读出列表项数量。",
    "checked 只是视觉勾选样式，不代表可交互 checkbox；需要可切换状态时使用 Checkbox 不要用列表标记。",
    "有意义的列表提供 aria-label 或前置标题，避免只有视觉分组。",
    "numbered 传 start 时语义顺序与视觉编号保持一致。",
  ],
  gotchas: [
    "checked 的勾选标记用 [&>li] 直接子选择器绘制；不要把 ListItem 包进额外的 div，否则标记会丢失。",
    "嵌套列表请再放一个独立的 List，不要手写 ul 套在 ListItem 里指望继承标记样式。",
    "List 的间距是 6px；需要更紧或更松时用 className 的 gap 类，而不要逐项改 margin。",
  ],
  patterns: [
    {
      title: "Checklist",
      description: "发布前检查项用 checked 变体；每项保持短语化。",
      render: <ListDemo />,
      code: `<List variant="checked">
  <ListItem>Published site</ListItem>
  <ListItem>Verified domain</ListItem>
  <ListItem>Invited the team</ListItem>
</List>`,
    },
    {
      title: "Related docs",
      description: "相关阅读列表用 bullet，链接直接作为列表项内容。",
      render: <ListLinksDemo />,
      code: `<List variant="bullet">
  <ListItem>
    <Link href="/docs/components/accordion">Accordion</Link> for stacked
    disclosure sections.
  </ListItem>
</List>`,
    },
  ],
})
