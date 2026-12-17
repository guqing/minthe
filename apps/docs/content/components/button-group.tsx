import {
  ButtonGroupDemo,
  ButtonGroupRenderDemo,
  ButtonGroupVerticalDemo,
} from "@/components/examples/button-group-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "button-group",
  title: "Button group",
  description:
    "把相邻的操作按钮拼成一组 segmented 按钮，接缝使用 1px 细线，支持水平和垂直方向、role=\"group\" 语义以及 render 换元素。",
  group: "Navigation",
  examples: [
    {
      id: "horizontal",
      title: "Horizontal",
      description:
        "默认水平排列，首尾按钮保留外圆角，中间按钮去掉相邻圆角并重叠 1px 接缝。",
      render: <ButtonGroupDemo />,
      code: `<ButtonGroup aria-label="Publish actions">
  <Button variant="secondary" size="base">Preview</Button>
  <Button variant="primary" size="base">Publish</Button>
</ButtonGroup>`,
    },
    {
      id: "vertical",
      title: "Vertical",
      description:
        "orientation=\"vertical\" 改为纵向堆叠，接缝移到顶部，适合窄侧栏里的排序或筛选切换。",
      render: <ButtonGroupVerticalDemo />,
      code: `<ButtonGroup orientation="vertical" aria-label="Sort order">
  <Button variant="secondary" size="base">Newest</Button>
  <Button variant="secondary" size="base">Most viewed</Button>
  <Button variant="secondary" size="base">Recently updated</Button>
</ButtonGroup>`,
    },
    {
      id: "render",
      title: "Render and icon split",
      description:
        "根节点用 render 换成 nav 时不再强制 role=\"group\"；按钮自身也可以用 render 换成链接，非 button 元素记得加 nativeButton={false}。",
      render: <ButtonGroupRenderDemo />,
      code: `<ButtonGroup
  aria-label="Editor actions"
  render={<nav aria-label="Editor actions" />}
>
  <Button
    variant="secondary"
    size="base"
    render={<a href="/docs" />}
    nativeButton={false}
  >
    Docs
  </Button>
  <Button variant="secondary" size="base">Changelog</Button>
</ButtonGroup>`,
    },
  ],
  anatomy: `<ButtonGroup orientation="horizontal" aria-label="Publish actions">
  <Button variant="secondary" size="base">Preview</Button>
  <Button variant="primary" size="base">Publish</Button>
</ButtonGroup>`,
  props: [
    {
      part: "ButtonGroup",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description:
            "排列方向，同时写入 data-orientation 并决定接缝所在的边。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "替换根元素，默认 Tabs 之外的原生 div；使用 render 时若未显式传 role 则不覆盖目标元素的原生语义。",
        },
        {
          name: "role",
          type: "string",
          default: '"group"',
          description:
            "默认 role=\"group\"；传 role=\"toolbar\" 可切换成工具栏语义，render 成 nav 时保持导航语义。",
        },
        {
          name: "aria-label / aria-labelledby",
          type: "string",
          description: "给整组操作提供可访问名称，推荐传入。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如宽度、margin 和 placement。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab / Shift+Tab", action: "按 DOM 顺序在组内按钮之间移动焦点" },
    { keys: "Enter / Space", action: "触发当前聚焦的按钮" },
  ],
  stylingHooks: [
    { name: 'data-slot="button-group"', description: "根元素。" },
    { name: 'data-component="button-group"', description: "组件级选择器。" },
    { name: 'data-orientation="horizontal" | "vertical"', description: "当前排列方向。" },
    { name: "[&>*:not(:first-child)]", description: "除首个以外的子控件获得 1px 接缝与负 margin 重叠。" },
    { name: "[&>*:focus-visible]", description: "聚焦按钮提升 z-index 到 10，避免焦点环被相邻控件盖住。" },
  ],
  classNameContract: [
    {
      part: "ButtonGroup",
      accepts: "width, margin, placement, grow, shrink-*",
      guidance:
        "只改整组布局。圆角、接缝颜色和方向由 orientation 与样式表决定；不要通过 className 改子按钮颜色或圆角。",
    },
  ],
  accessibility: [
    "默认根元素是 role=\"group\"，请通过 aria-label 或 aria-labelledby 提供组名称，例如 Publish actions。",
    "组内按钮仍保留各自的按钮角色和可访问名称；不要用 ButtonGroup 替代 SegmentedControl 的 pressed 状态语义。",
    "所有子控件必须保持键盘可达；Tab 依次经过，不要把 tabIndex={-1} 手动加在相邻按钮上。",
    "render 换成 nav 或 toolbar 时，按用途显式填写对应 aria-label，并避免同时写冲突的 role。",
  ],
  gotchas: [
    "接缝依赖直接子元素选择器 [&>*]，中间不要插入额外包装 div，否则接缝和圆角裁剪会失效。",
    "ButtonGroup 不会自动把相邻按钮变成互斥选中状态；需要 aria-pressed 或单选行为时改用 SegmentedControl 或 ToggleGroup。",
    "子按钮的圆角会被统一覆盖为 segmented 形态；需要独立圆角的按钮不要放进组内。",
    "使用 render 换成 nav 时要显式传 aria-label，测试或读屏器会按 navigation 角色查找它。",
  ],
  patterns: [
    {
      title: "Primary action with menu",
      description: "主操作和下拉按钮拼成一组，下拉按钮使用 square shape 并提供 aria-label。",
      render: <ButtonGroupRenderDemo />,
      code: `<ButtonGroup aria-label="Create actions">
  <Button variant="primary" size="base">
    <Plus />
    New page
  </Button>
  <Button variant="primary" size="base" shape="square" aria-label="More create options">
    <ChevronDown />
  </Button>
</ButtonGroup>`,
    },
    {
      title: "Toolbar grouping",
      description: "工具条里可以把相关操作分组，并用 role=\"toolbar\" 表示整体语义。",
      render: <ButtonGroupDemo />,
      code: `<ButtonGroup role="toolbar" aria-label="Publish actions">
  <Button variant="secondary" size="base">Preview</Button>
  <Button variant="primary" size="base">Publish</Button>
</ButtonGroup>`,
    },
  ],
})
