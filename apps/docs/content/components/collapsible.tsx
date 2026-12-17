import {
  CollapsibleDefaultOpenDemo,
  CollapsibleDemo,
  CollapsibleIconDemo,
} from "@/components/examples/collapsible-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "collapsible",
  title: "Collapsible",
  description:
    "基于 Base UI Collapsible 的单项展开面板：Root、Trigger 和 Content 分开导出，触发器保持无样式，通常用 Button 组合。",
  group: "Navigation",
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "把 CollapsibleTrigger 的 render 指向 Button，展开状态和焦点环都由 Button 接管。",
      render: <CollapsibleDemo />,
      code: `<Collapsible>
  <CollapsibleTrigger render={<Button variant="secondary" size="base" />}>
    Advanced settings
  </CollapsibleTrigger>
  <CollapsibleContent>
    <div className="pt-2 text-body text-muted-foreground">
      Search indexing is enabled for this site.
    </div>
  </CollapsibleContent>
</Collapsible>`,
    },
    {
      id: "default-open",
      title: "Default open",
      description: "defaultOpen 让面板初始展开；受控时改用 open 和 onOpenChange。",
      render: <CollapsibleDefaultOpenDemo />,
      code: `<Collapsible defaultOpen>
  <CollapsibleTrigger render={<Button variant="ghost" size="small" />}>
    Release notes
  </CollapsibleTrigger>
  <CollapsibleContent>
    <div className="rounded-lg border border-border bg-card p-3">
      Version 1.4 adds docs tables and API field cards.
    </div>
  </CollapsibleContent>
</Collapsible>`,
    },
    {
      id: "icon",
      title: "Icon trigger",
      description:
        "给触发按钮加 group，配合 data-panel-open 旋转箭头图标，不需要额外状态。",
      render: <CollapsibleIconDemo />,
      code: `<Collapsible>
  <CollapsibleTrigger
    render={<Button variant="ghost" size="small" className="group" />}
    className="w-full justify-between"
  >
    Show changelog
    <ChevronDown className="transition-transform group-data-[panel-open]:rotate-180" />
  </CollapsibleTrigger>
  <CollapsibleContent>
    <div className="pt-2 text-body text-muted-foreground">
      Two fixes and one new component in this release.
    </div>
  </CollapsibleContent>
</Collapsible>`,
    },
  ],
  anatomy: `<Collapsible open={open} onOpenChange={setOpen}>
  <CollapsibleTrigger render={<Button variant="ghost" size="small" />}>
    Toggle
  </CollapsibleTrigger>
  <CollapsibleContent>Panel content</CollapsibleContent>
</Collapsible>`,
  props: [
    {
      part: "Collapsible",
      props: [
        {
          name: "open / defaultOpen",
          type: "boolean",
          default: "false",
          description: "受控或非受控的展开状态。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "展开状态变化回调，保留 eventDetails 和 cancel()。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用整个面板的交互。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换根元素。",
        },
      ],
    },
    {
      part: "CollapsibleTrigger",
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
      part: "CollapsibleContent",
      props: [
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
          description: "用 hidden=\"until-found\" 支持页内查找展开。",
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
    { keys: "Tab", action: "聚焦触发器或进入展开面板" },
    { keys: "Enter / Space", action: "展开或收起面板" },
  ],
  stylingHooks: [
    { name: 'data-slot="collapsible"', description: "根元素。" },
    { name: 'data-slot="collapsible-trigger"', description: "触发器。" },
    { name: 'data-slot="collapsible-content"', description: "动画面板。" },
    { name: "data-open / data-closed", description: "根元素和面板的展开状态。" },
    { name: "data-panel-open", description: "触发器展开状态。" },
    { name: "data-starting-style / data-ending-style", description: "高度动画起止帧。" },
    { name: "--collapsible-panel-height", description: "Base UI 提供的面板高度变量。" },
  ],
  classNameContract: [
    {
      part: "Collapsible",
      accepts: "width, max-w-*, margin, grid placement",
      guidance: "只改布局。",
    },
    {
      part: "CollapsibleTrigger",
      accepts: "layout classes passed to the rendered element",
      guidance:
        "触发器本身不带视觉样式；优先用 render 指向 Button，再把布局类交给 Button。",
    },
    {
      part: "CollapsibleContent",
      accepts: "width, max-w-*, margin",
      guidance:
        "高度动画和内边距由组件控制；需要内边距时在内容里包一层。",
    },
  ],
  accessibility: [
    "Base UI 自动维护触发器的 aria-expanded、aria-controls 和面板 id 关联。",
    "触发器默认渲染原生 button；替换元素时若不是按钮，传 nativeButton={false} 并保证可聚焦。",
    "使用 Button 作为渲染目标时，焦点环、禁用态和 Enter/Space 行为保持一致。",
    "面板内容中避免放第二个交互元素替代触发器；需要多个操作时在展开的内容里单独放按钮。",
  ],
  gotchas: [
    "CollapsibleTrigger 故意不预设样式；直接渲染裸按钮会使用浏览器默认外观，建议始终 render 到 Button。",
    "面板默认在关闭时卸载；要保留内部输入值或挂载状态时传 keepMounted。",
    "箭头旋转依赖 data-panel-open；给触发元素加 group 后在图标上用 group-data-[panel-open] 变体。",
    "icon 触发器里的箭头会继承 Button 的 [&_svg] 尺寸规则，不要再手动改颜色或字号。",
  ],
  patterns: [
    {
      title: "Progressive disclosure",
      description: "把低频设置收进 Collapsible，主流程保持简短；触发器用 secondary Button。",
      render: <CollapsibleDemo />,
      code: `<Collapsible>
  <CollapsibleTrigger render={<Button variant="secondary" size="base" />}>
    Advanced settings
  </CollapsibleTrigger>
  <CollapsibleContent>
    <div className="pt-2 text-body text-muted-foreground">
      Search indexing is enabled for this site.
    </div>
  </CollapsibleContent>
</Collapsible>`,
    },
    {
      title: "Rotating chevron",
      description: "用 group + data-panel-open 控制图标旋转，避免受控状态只为了动画。",
      render: <CollapsibleIconDemo />,
      code: `<CollapsibleTrigger
  render={<Button variant="ghost" size="small" className="group" />}
  className="w-full justify-between"
>
  Show changelog
  <ChevronDown className="transition-transform group-data-[panel-open]:rotate-180" />
</CollapsibleTrigger>`,
    },
  ],
})
