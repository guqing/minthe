import {
  NumberInputDemo,
  NumberInputDisabledDemo,
} from "@/components/examples/number-input-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "number-input",
  title: "Number input",
  description:
    "基于 Base UI Number Field 的数值输入：支持加减按钮、键盘步进、格式化和可选的拖拽 scrub 区域。",
  group: "Overlays",
  examples: [
    {
      id: "controlled",
      title: "Controlled number input",
      description:
        "受控值通过 value 和 onValueChange 同步；onValueChange 同时返回 reason 和 event。",
      render: <NumberInputDemo />,
      code: `const [value, setValue] = React.useState<number | null>(100)

<NumberInput
  id="seats"
  value={value}
  onValueChange={setValue}
  min={0}
  max={50}
>
  <NumberInputGroup>
    <NumberInputDecrement />
    <NumberInputInput />
    <NumberInputIncrement />
  </NumberInputGroup>
</NumberInput>`,
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "disabled 同时作用于输入框和加减按钮，并保留 50% 不透明度。",
      render: <NumberInputDisabledDemo />,
      code: `<NumberInput id="credits" defaultValue={12} disabled>
  <NumberInputGroup>
    <NumberInputDecrement />
    <NumberInputInput />
    <NumberInputIncrement />
  </NumberInputGroup>
</NumberInput>`,
    },
    {
      id: "format",
      title: "Formatting and steps",
      description:
        "用 format 传 Intl.NumberFormatOptions；smallStep 和 largeStep 控制 Alt/Shift 加方向键的步长。",
      code: `<NumberInput
  defaultValue={1250}
  min={0}
  max={10000}
  step={50}
  largeStep={500}
  format={{ style: "currency", currency: "USD" }}
>
  <NumberInputGroup>
    <NumberInputDecrement />
    <NumberInputInput />
    <NumberInputIncrement />
  </NumberInputGroup>
</NumberInput>`,
    },
  ],
  anatomy: `<NumberInput defaultValue={100} min={0} max={999}>
  <NumberInputGroup>
    <NumberInputDecrement />
    <NumberInputInput aria-label="Quantity" />
    <NumberInputIncrement />
  </NumberInputGroup>
</NumberInput>`,
  props: [
    {
      part: "NumberInput",
      props: [
        {
          name: "value",
          type: "number | null",
          description: "受控数值；null 表示空值。",
        },
        {
          name: "defaultValue",
          type: "number",
          description: "非受控初始值。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "数值变化时触发；eventDetails.reason 区分输入、按钮、键盘、scrub 等来源。",
        },
        {
          name: "onValueCommitted",
          type: "(value, eventDetails) => void",
          description: "失焦、松开 scrub 或松开加减按钮后提交数值。",
        },
        {
          name: "min / max",
          type: "number",
          description: "数值边界；Home/End 在定义了边界时分别跳到 min/max。",
        },
        {
          name: "step",
          type: "number | 'any'",
          default: "1",
          description: "方向键和按钮的步长；传 any 关闭步进校验。",
        },
        {
          name: "smallStep / largeStep",
          type: "number",
          default: "0.1 / 10",
          description: "Alt 和 Shift 组合方向键时的步长。",
        },
        {
          name: "format / locale",
          type: "Intl.NumberFormatOptions / Intl.LocalesArgument",
          description: "展示格式和 locale。",
        },
        {
          name: "disabled / readOnly / required / name",
          type: "对应原生属性",
          description: "禁用、只读、必填和表单字段名。",
        },
        {
          name: "allowWheelScrub / snapOnStep / allowOutOfRange",
          type: "boolean",
          default: "false",
          description: "滚轮改值、步进吸附，以及输入时不立即钳制越界值。",
        },
        {
          name: "invalid",
          type: "boolean",
          default: "false",
          description: "错误状态；同步设置组合容器的 data-invalid 和 aria-invalid，并使用 destructive 边框。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换根元素；非按钮语义时按 Base UI 约定处理 nativeButton。",
        },
      ],
    },
    {
      part: "NumberInputGroup",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局和宽度类；边框、圆角和焦点环由组件控制。",
        },
      ],
    },
    {
      part: "NumberInputInput",
      props: [
        {
          name: "aria-label",
          type: "string",
          description: "没有外部 label 时必须提供。",
        },
        {
          name: "className",
          type: "string",
          description: "布局类；数值使用 tabular-nums 对齐。",
        },
      ],
    },
    {
      part: "NumberInputIncrement / NumberInputDecrement",
      props: [
        {
          name: "aria-label",
          type: "string",
          default: '"Increase" / "Decrease"',
          description: "按钮的可访问名称。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "默认使用 Plus/Minus 图标；可替换图标或文字。",
        },
        {
          name: "render / nativeButton",
          type: "ReactElement | function / boolean",
          description: "换元素时非 button 元素设置 nativeButton={false}。",
        },
      ],
    },
    {
      part: "NumberInputScrubArea / NumberInputScrubAreaCursor",
      props: [
        {
          name: "direction",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "拖拽改值的方向。",
        },
        {
          name: "pixelSensitivity",
          type: "number",
          default: "2",
          description: "指针移动多少像素改变一个步长。",
        },
      ],
    },
  ],
  keys: [
    { keys: "ArrowUp / ArrowDown", action: "按 step 增减数值" },
    { keys: "Shift + ArrowUp / ArrowDown", action: "按 largeStep 增减" },
    { keys: "Alt + ArrowUp / ArrowDown", action: "按 smallStep 增减" },
    { keys: "Home / End", action: "在定义了 min/max 时跳到边界" },
    { keys: "Tab", action: "在输入框和加减按钮之间移动" },
  ],
  stylingHooks: [
    { name: 'data-slot="number-input"', description: "根容器，带 data-component=\"number-input\"。" },
    { name: 'data-slot="number-input-group"', description: "输入框和按钮的组合容器。" },
    { name: 'data-slot="number-input-input"', description: "原生输入元素。" },
    { name: 'data-slot="number-input-increment" / "number-input-decrement"', description: "加减按钮。" },
    { name: "data-disabled", description: "禁用状态。" },
    { name: "data-invalid", description: "组合容器和根节点上的错误状态；组合容器同步 aria-invalid，并使用 destructive 边框和阴影。" },
    { name: "focus-within:shadow-focus-ring", description: "组合容器上的 1px 内环 + 2px 外环。" },
  ],
  classNameContract: [
    {
      part: "NumberInput",
      accepts: "layout, width, flex/grid placement, margin",
      guidance: "不要在这里改视觉样式；它只负责外层布局。",
    },
    {
      part: "NumberInputGroup",
      accepts: "width, height, layout",
      guidance: "默认 h-8、w-full；宽度通过 className 或外层容器控制。",
    },
    {
      part: "NumberInputInput",
      accepts: "text-align, padding, width",
      guidance: "不要覆盖颜色、圆角和焦点环。",
    },
  ],
  accessibility: [
    "始终用 Label 的 htmlFor 关联 NumberInput 的 id，或给 NumberInputInput 提供 aria-label。",
    "加减按钮默认带 Increase/Decrease 的 aria-label；替换为自定义内容时保留可访问名称。",
    "错误状态通过 invalid prop 或外层 Field 的 invalid 传入；组合容器输出 data-invalid 和 aria-invalid，并显示 destructive 边框和阴影。",
    "只读和禁用状态由 Base UI 同步到原生输入与按钮。",
  ],
  gotchas: [
    "NumberInput 的 value 是 number | null；清空输入时得到 null，不要假定一定是 0。",
    "传入 min 和 step 才能启用原生步进校验；需要任意小数时把 step 设为 \"any\"。",
    "受控模式必须更新 value；只监听 onValueChange 而不回写会让输入值停留在旧状态。",
    "不要把加减按钮放到 NumberInputGroup 之外，否则边框和焦点样式不会合并。",
  ],
  patterns: [
    {
      title: "With Field",
      description: "需要说明和错误提示时，把 NumberInput 放进 Field 并让 FieldLabel 指向根 id。",
      code: `<Field>
  <FieldLabel htmlFor="quantity">Quantity</FieldLabel>
  <NumberInput id="quantity" defaultValue={1} min={1}>
    <NumberInputGroup>
      <NumberInputDecrement />
      <NumberInputInput />
      <NumberInputIncrement />
    </NumberInputGroup>
  </NumberInput>
  <FieldDescription>At least 1 seat is required.</FieldDescription>
</Field>`,
    },
    {
      title: "Scrub area label",
      description: "拖拽标签需要放在 ScrubArea 内，并设置 cursor-ew-resize。",
      code: `<NumberInput defaultValue={100}>
  <NumberInputScrubArea>
    <label htmlFor="amount">Amount</label>
  </NumberInputScrubArea>
  <NumberInputGroup>
    <NumberInputDecrement />
    <NumberInputInput id="amount" />
    <NumberInputIncrement />
  </NumberInputGroup>
</NumberInput>`,
    },
  ],
})
