import { ColorPickerBasicDemo } from "@/components/examples/color-picker/basic"
import { ColorPickerCustomTriggerDemo } from "@/components/examples/color-picker/custom-trigger"
import { ColorPickerDefaultContentDemo } from "@/components/examples/color-picker/default-content"
import { ColorPickerWithPresetsDemo } from "@/components/examples/color-picker/color-with-presets"
import { ColorPickerUncontrolledDemo } from "@/components/examples/color-picker/uncontrolled-with-default"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "color-picker",
  title: "Color picker",
  description:
    "原生 input[type=color] 与 Popover 的组合：提供色块触发器、原生取色、十六进制输入规范化和可选的预设色板，不引入重量级颜色库。",
  group: "Components",
  examples: [
    {
      id: "basic",
      title: "Controlled color",
      description:
        "受控 value 始终是规范化后的 6 位小写十六进制；触发器显示当前色块和值，下方同步读数。",
      render: <ColorPickerBasicDemo />,
      code: exampleSources["color-picker/basic"],
    },
    {
      id: "default-content",
      title: "Default popover content",
      description:
        "不传 children 时 ColorPickerContent 默认渲染原生取色器和十六进制输入框。",
      render: <ColorPickerDefaultContentDemo />,
      code: exampleSources["color-picker/default-content"],
    },
    {
      id: "custom-trigger",
      title: "Custom trigger",
      description:
        "触发器支持 Base UI 的 render prop，可以组合 Button 或自定义元素；非 button 元素加 nativeButton={false}。",
      render: <ColorPickerCustomTriggerDemo />,
      code: exampleSources["color-picker/custom-trigger"],
    },
  ],
  anatomy: `<ColorPicker value={value} onValueChange={setValue}>
  <ColorPickerTrigger />
  <ColorPickerContent>
    <ColorPickerInput />
    <ColorPickerHexInput />
    <ColorPickerPresets colors={["#336699", "#4cbba5"]} />
  </ColorPickerContent>
</ColorPicker>`,
  props: [
    {
      part: "ColorPicker",
      props: [
        {
          name: "value",
          type: "string",
          description: "受控十六进制颜色；内部会规范化为 #rrggbb。",
        },
        {
          name: "defaultValue",
          type: "string",
          default: '"#000000"',
          description: "非受控初始颜色。",
        },
        {
          name: "onValueChange",
          type: "(value: string) => void",
          description: "颜色变化时触发，参数永远是规范化后的 6 位小写十六进制。",
        },
        {
          name: "open / defaultOpen / onOpenChange",
          type: "boolean / boolean / (open, eventDetails) => void",
          description: "透传 Popover 的展开状态和事件详情。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用触发器、取色器和预设按钮。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "ColorPickerTrigger、ColorPickerContent 等 parts。",
        },
      ],
    },
    {
      part: "ColorPickerTrigger",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "默认显示色块和十六进制文本；自定义时请保留可读值。",
        },
        {
          name: "id",
          type: "string",
          description: "配合外部 Label 的 htmlFor 关联。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换触发元素；不是 button 时传 nativeButton={false}。",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "覆盖根节点的 disabled。",
        },
      ],
    },
    {
      part: "ColorPickerContent",
      props: [
        {
          name: "align / sideOffset",
          type: "Popover 定位属性",
          default: '"center" / 4',
          description: "透传 PopoverContent 的定位参数。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "不传时渲染原生取色器和十六进制输入。",
        },
      ],
    },
    {
      part: "ColorPickerInput",
      props: [
        {
          name: "type",
          type: '"color"（固定）',
          description: "原生颜色选择器，点击后打开系统取色面板。",
        },
        {
          name: "aria-label",
          type: "string",
          default: '"Pick color"',
          description: "原生取色控件的可访问名称。",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "禁用原生取色控件。",
        },
      ],
    },
    {
      part: "ColorPickerHexInput",
      props: [
        {
          name: "aria-label",
          type: "string",
          default: '"Hex color"',
          description: "十六进制输入框的可访问名称。",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "禁用输入框。",
        },
        {
          name: "onFocus / onBlur / onKeyDown",
          type: "原生事件回调",
          description: "在组件行为之后调用；Enter 会提交当前草稿，合法十六进制在输入时立即生效。",
        },
      ],
    },
    {
      part: "ColorPickerPresets",
      props: [
        {
          name: "colors",
          type: "string[]",
          description: "必填。预设颜色列表，非法值会被过滤。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局和间距类。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Enter / Space / ArrowDown", action: "在触发器上打开 Popover" },
    { keys: "Escape", action: "关闭 Popover 并把焦点还给触发器" },
    { keys: "Tab / Shift+Tab", action: "在原生取色器、十六进制输入和预设色板间移动" },
    { keys: "Enter", action: "提交当前草稿并校验非法输入" },
    { keys: "ArrowLeft / ArrowRight / ArrowUp / ArrowDown", action: "在预设色板中移动 roving 焦点" },
    { keys: "Home / End", action: "跳到预设色板的第一个或最后一个颜色" },
  ],
  stylingHooks: [
    { name: 'data-slot="popover-trigger" / data-component="color-picker-trigger"', description: "触发按钮，保留 PopoverTrigger 的 data-slot 并带组件级 data-component。" },
    { name: 'data-slot="color-picker-swatch"', description: "触发器里的色块预览。" },
    { name: 'data-slot="popover-content" / data-component="color-picker-content"', description: "Popover 弹出层，保留 PopoverContent 的 data-slot。" },
    { name: 'data-slot="color-picker-input"', description: "原生 input[type=color]。" },
    { name: 'data-slot="color-picker-hex-input"', description: "十六进制文本输入。" },
    { name: 'data-slot="color-picker-preset"', description: "预设色块按钮；带 data-color 和 data-selected。" },
    { name: "aria-invalid", description: "十六进制草稿非法时出现在输入框上。" },
  ],
  classNameContract: [
    {
      part: "ColorPicker",
      accepts: "无 DOM 输出；布局类写在触发器或外层容器上",
      guidance: "它是上下文和 Popover 根节点，不渲染元素。",
    },
    {
      part: "ColorPickerTrigger",
      accepts: "width, margin, layout",
      guidance: "默认 w-full h-8；不要覆盖颜色、圆角、边框和焦点环。",
    },
    {
      part: "ColorPickerContent",
      accepts: "width, max-width, padding, align 相关布局",
      guidance: "默认 w-auto p-3；内容宽度由内部面板决定。",
    },
    {
      part: "ColorPickerInput / ColorPickerHexInput",
      accepts: "width, layout",
      guidance: "都默认占满容器宽度；十六进制输入已使用等宽字体。",
    },
    {
      part: "ColorPickerPresets",
      accepts: "flex/wrap, gap, width",
      guidance: "色块尺寸和选中焦点环由组件控制。",
    },
  ],
  accessibility: [
    "触发器是按钮语义，带 aria-haspopup 和 aria-expanded；打开后按 Escape 会关闭并恢复焦点。",
    "原生取色器和十六进制输入都有默认 aria-label，可在嵌入表单时替换成更具体的名称。",
    "十六进制输入在输入合法值（3 位或 6 位）时立即规范化并触发 onValueChange；非法草稿在失焦或按 Enter 时标记 aria-invalid 且不会触发 onValueChange。",
    "预设色块使用 group + roving tabindex，按 Enter/Space 应用颜色，aria-pressed 表示当前选中项。",
  ],
  gotchas: [
    "颜色值只支持 #rrggbb；3 位简写 #abc 会被展开为 #aabbcc，非法输入保持当前颜色不变。",
    "原生 input[type=color] 没有透明度和 alpha 通道；需要透明度时不要静默丢弃用户输入。",
    "色块预览使用内联 backgroundColor 展示用户选择的任意颜色，这是唯一不走语义 token 的地方。",
    "受控 value 传入非法字符串时会回退到 #000000；应用层应先校验外部来源的颜色。",
  ],
  patterns: [
    {
      title: "Color with presets",
      description: "预设色板放在内容区，用紧凑间距排列，点击后立即应用。",
      render: <ColorPickerWithPresetsDemo />,
      code: exampleSources["color-picker/color-with-presets"],
    },
    {
      title: "Uncontrolled with default",
      description: "只关心结果时可以直接使用 defaultValue，并配合外部 Label 关联触发器。",
      render: <ColorPickerUncontrolledDemo />,
      code: exampleSources["color-picker/uncontrolled-with-default"],
    },
  ],
})
