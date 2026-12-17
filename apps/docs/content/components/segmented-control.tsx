import { SegmentedControlBasicDemo } from "@/components/examples/segmented-control/basic"
import { SegmentedControlDisabledDemo } from "@/components/examples/segmented-control/disabled"
import { SegmentedControlIconsDemo } from "@/components/examples/segmented-control/icons"
import { SegmentedControlMultipleDemo } from "@/components/examples/segmented-control/multiple"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "segmented-control",
  title: "Segmented control",
  description:
    "把 ToggleGroup 画成一排分段按钮，用于视图切换或互斥筛选；基于 Base UI Toggle Group，pressed 状态写入 data-pressed。",
  group: "Form controls",
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "单选用一个值：value 和 onValueChange 都以数组传递，示例保留当前选中项并显示结果。",
      render: <SegmentedControlBasicDemo />,
      code: exampleSources["segmented-control/basic"],
    },
    {
      id: "icons",
      title: "With icons",
      description: "分段可以同时包含图标和文字；图标加 aria-hidden，标签保持可读。",
      render: <SegmentedControlIconsDemo />,
      code: exampleSources["segmented-control/icons"],
    },
    {
      id: "disabled",
      title: "Disabled item",
      description: "单个分段可设为 disabled，保留在布局中但不可按下。",
      render: <SegmentedControlDisabledDemo />,
      code: exampleSources["segmented-control/disabled"],
    },
  ],
  anatomy: `<SegmentedControl defaultValue={["30d"]} aria-label="Date range">
  <SegmentedControlItem value="7d">7 days</SegmentedControlItem>
  <SegmentedControlItem value="30d">30 days</SegmentedControlItem>
  <SegmentedControlItem value="90d">90 days</SegmentedControlItem>
</SegmentedControl>`,
  props: [
    {
      part: "SegmentedControl",
      props: [
        {
          name: "value / defaultValue",
          type: "string[]",
          description: "按下项的数组；默认单选只保留一个值。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "按下项变化回调，参数为当前按下的 value 数组。",
        },
        {
          name: "multiple",
          type: "boolean",
          default: "false",
          description: "允许多个分段同时按下，适合筛选标签。",
        },
        {
          name: "disabled / orientation / loopFocus",
          type: "boolean / 'horizontal' | 'vertical' / boolean",
          description: "整组禁用、方向和键盘焦点循环。",
        },
        {
          name: "aria-label / aria-labelledby",
          type: "string",
          description: "给整组提供可访问名称。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；默认 inline-flex 容器。",
        },
      ],
    },
    {
      part: "SegmentedControlItem",
      props: [
        {
          name: "value",
          type: "string",
          required: true,
          description: "该分段的唯一值。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用单个分段。",
        },
        {
          name: "pressed / defaultPressed",
          type: "boolean",
          description: "在组外单独使用时的受控 / 非受控 pressed；组内由 value 决定。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "进入 / 离开分段组" },
    { keys: "Arrow keys", action: "在分段之间移动焦点" },
    { keys: "Space / Enter", action: "切换当前分段的 pressed 状态" },
  ],
  stylingHooks: [
    { name: 'data-slot="segmented-control"', description: "组容器，muted 背景与 2px 内边距。" },
    { name: 'data-slot="segmented-control-item"', description: "单个分段。" },
    { name: "data-pressed", description: "按下态获得抬升表面和阴影。" },
    { name: "data-disabled", description: "禁用态。" },
    { name: "focus-visible:shadow-focus-ring", description: "分段焦点环。" },
  ],
  classNameContract: [
    {
      part: "SegmentedControl",
      accepts: "width, margin, placement, flex-*, align-self",
      guidance: "只改布局。背景、圆角和内边距由组件决定。",
    },
    {
      part: "SegmentedControlItem",
      accepts: "width, padding-inline, margin",
      guidance:
        "分段宽度默认由内容决定；需要等宽时用布局类设置宽度。颜色、圆角、高度由组件决定。",
    },
  ],
  accessibility: [
    "SegmentedControl 必须有可访问名称（aria-label 或 aria-labelledby）；不要只靠图标传达当前视图。",
    "只在选项互斥或筛选语义清楚时使用；纯触发操作的按钮请用 Button / ButtonGroup。",
    "图标分段同时保留文字或 aria-label，装饰图标加 aria-hidden=\"true\"。",
    "选中状态由 aria-pressed 暴露给读屏器；不要自己写 aria-selected。",
  ],
  gotchas: [
    "value / onValueChange 是数组而不是字符串；单选时也需要传 [value]。",
    "单选模式下点击当前分段会触发取消选中；受控时请忽略空数组以保持始终有一个选项。",
    "不要用 className 改 pressed 背景或圆角；需要不同层级时换用 ButtonGroup。",
    "分段宽度由内容决定，文本长度差异过大时请统一措辞或约束宽度。",
  ],
  patterns: [
    {
      title: "Multiple filters",
      description:
        "multiple 打开后每个分段独立切换，onValueChange 返回全部按下项；适合邮件或列表筛选。",
      render: <SegmentedControlMultipleDemo />,
      code: exampleSources["segmented-control/multiple"],
    },
  ],
})
