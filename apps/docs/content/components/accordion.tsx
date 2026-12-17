import { AccordionPlayground } from "@/components/playgrounds/accordion"
import {
  AccordionDemo,
  AccordionMultipleDemo,
} from "@/components/examples/accordion-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "accordion",
  title: "Accordion",
  description:
    "基于 Base UI Accordion 的纵向折叠分组：标题区、触发器和可动画内容，支持单项或多项同时展开。",
  group: "Navigation",
  playground: <AccordionPlayground />,
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "默认一次只展开一项；点击已展开项会关闭它。组件会为触发器补上旋转箭头。",
      render: <AccordionDemo />,
      code: `<Accordion defaultValue={["getting-started"]}>
  <AccordionItem value="getting-started">
    <AccordionHeader>
      <AccordionTrigger>What is Minthe?</AccordionTrigger>
    </AccordionHeader>
    <AccordionContent>
      Minthe is the shadcn component library for the Mentha design system.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    },
    {
      id: "multiple",
      title: "Multiple",
      description:
        "传入 multiple 后可以同时展开多项；单个 AccordionItem 也可以单独 disabled。",
      render: <AccordionMultipleDemo />,
      code: `<Accordion multiple defaultValue={["requests", "webhooks"]}>
  <AccordionItem value="requests">
    <AccordionHeader>
      <AccordionTrigger>Request limits</AccordionTrigger>
    </AccordionHeader>
    <AccordionContent>Growth plans include 100,000 requests.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="disabled" disabled>
    <AccordionHeader>
      <AccordionTrigger>Disabled section</AccordionTrigger>
    </AccordionHeader>
    <AccordionContent>This section cannot be opened.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    },
  ],
  anatomy: `<Accordion defaultValue={["item"]} multiple={false}>
  <AccordionItem value="item">
    <AccordionHeader>
      <AccordionTrigger>Section title</AccordionTrigger>
    </AccordionHeader>
    <AccordionContent>Panel content</AccordionContent>
  </AccordionItem>
</Accordion>`,
  props: [
    {
      part: "Accordion",
      props: [
        {
          name: "value / defaultValue",
          type: "unknown[]",
          description: "受控或非受控的展开项 value 数组。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "展开项变化回调，保留 Base UI eventDetails 和 cancel()。",
        },
        {
          name: "multiple",
          type: "boolean",
          default: "false",
          description: "允许同时展开多项。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用整个分组。",
        },
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "关闭时保留面板 DOM。",
        },
        {
          name: "hiddenUntilFound",
          type: "boolean",
          default: "false",
          description: "用 hidden=\"until-found\" 支持浏览器页内查找展开。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换根元素。",
        },
      ],
    },
    {
      part: "AccordionItem",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "唯一标识；未传时自动生成。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用当前项。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "当前项展开或关闭回调。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换条目根元素。",
        },
      ],
    },
    {
      part: "AccordionHeader",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换标题元素；默认渲染 <h3>。",
        },
      ],
    },
    {
      part: "AccordionTrigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换触发元素；不是 <button> 时传 nativeButton={false}。",
        },
        {
          name: "nativeButton",
          type: "boolean",
          default: "true",
          description: "render 目标是否为原生按钮。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用触发器。",
        },
      ],
    },
    {
      part: "AccordionContent",
      props: [
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "覆盖根级 keepMounted，关闭时保留面板。",
        },
        {
          name: "hiddenUntilFound",
          type: "boolean",
          default: "false",
          description: "覆盖根级 hiddenUntilFound。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换面板元素。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在各触发器之间移动焦点" },
    { keys: "Enter / Space", action: "展开或收起当前项" },
    { keys: "Tab", action: "进入已展开面板内的可交互元素" },
  ],
  stylingHooks: [
    { name: 'data-slot="accordion"', description: "根元素。" },
    { name: 'data-slot="accordion-item"', description: "条目容器。" },
    { name: 'data-slot="accordion-header"', description: "标题容器，默认 <h3>。" },
    { name: 'data-slot="accordion-trigger"', description: "触发按钮。" },
    { name: 'data-slot="accordion-content"', description: "动画面板。" },
    { name: 'data-slot="accordion-content-inner"', description: "面板内边距容器。" },
    { name: "data-open / data-closed", description: "条目和面板的展开状态。" },
    { name: "data-panel-open", description: "触发器展开状态，用于旋转箭头。" },
    { name: "data-starting-style / data-ending-style", description: "高度动画起止帧。" },
    { name: "--accordion-panel-height", description: "Base UI 提供的面板高度变量。" },
    { name: "focus-visible:shadow-focus-ring", description: "1px 内环 + 2px 外环。" },
  ],
  classNameContract: [
    {
      part: "Accordion",
      accepts: "width, max-w-*, margin, grid placement",
      guidance: "只改布局；间距由内部条目负责。",
    },
    {
      part: "AccordionItem",
      accepts: "width, margin, grid placement",
      guidance: "边框和最后一项去掉底边由组件控制。",
    },
    {
      part: "AccordionHeader",
      accepts: "width, margin, flex layout",
      guidance: "不要改字号和字重。",
    },
    {
      part: "AccordionTrigger",
      accepts: "width, margin, justify-*, gap-*, text-align",
      guidance: "文字字号、颜色、内边距和箭头由组件控制。",
    },
    {
      part: "AccordionContent",
      accepts: "width, margin, grid placement",
      guidance: "内边距和高度动画由组件控制；内容放进默认 inner 容器。",
    },
  ],
  accessibility: [
    "AccordionHeader 默认渲染 <h3>，把触发器包在真实标题里，保留页面标题层级。",
    "Base UI 自动维护 aria-expanded、aria-controls 和面板的 region/aria-labelledby 关联。",
    "禁用的条目会设置 data-disabled 并从 Tab 顺序和交互中排除。",
    "展开/收起仅用 Enter 和 Space 触发；不要额外绑定方向键漫游焦点。",
  ],
  gotchas: [
    "默认 single 模式：打开第二项会自动关闭第一项；需要同时展开时传 multiple。",
    "内容默认在关闭后卸载，需要保留表单状态时给 Accordion、AccordionItem 或 AccordionContent 传 keepMounted。",
    "AccordionTrigger 已内置旋转箭头，不要再自己塞一个 ChevronDown。",
    "用 render 替换成链接或自定义元素时，如果目标不是原生按钮，必须传 nativeButton={false}。",
  ],
  patterns: [
    {
      title: "FAQ section",
      description:
        "长答案放在 AccordionContent 中，保持标题短语化并默认展开第一项。",
      render: <AccordionDemo />,
      code: `<Accordion defaultValue={["getting-started"]}>
  <AccordionItem value="getting-started">
    <AccordionHeader>
      <AccordionTrigger>What is Minthe?</AccordionTrigger>
    </AccordionHeader>
    <AccordionContent>Minthe is the shadcn component library.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    },
    {
      title: "Settings groups",
      description:
        "设置或 API 文档的多组说明可以传 multiple，让用户同时比对几组内容。",
      render: <AccordionMultipleDemo />,
      code: `<Accordion multiple defaultValue={["requests", "webhooks"]}>
  <AccordionItem value="requests">
    <AccordionHeader>
      <AccordionTrigger>Request limits</AccordionTrigger>
    </AccordionHeader>
    <AccordionContent>Growth plans include 100,000 requests.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    },
  ],
})
