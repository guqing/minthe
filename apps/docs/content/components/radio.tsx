import { RadioDisabledDemo } from "@/components/examples/radio/disabled"
import { RadioGroupDemo } from "@/components/examples/radio/group"
import { RadioInlineDemo } from "@/components/examples/radio/inline"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "radio",
  title: "Radio",
  description:
    "RadioGroup + RadioGroupItem，基于 Base UI Radio，16px 圆形控件并保证同组内互斥单选。",
  group: "Form controls",
  examples: [
    {
      id: "group",
      title: "Group",
      description:
        "受控值通过 RadioGroup 的 value 和 onValueChange 同步；每个选项用 RadioGroupItem 的 value 标识。",
      render: <RadioGroupDemo />,
      code: exampleSources["radio/group"],
    },
    {
      id: "inline",
      title: "Inline layout",
      description:
        "RadioGroup 默认是纵向 grid gap-2；用布局类 grid-cols-3 可排成一行。",
      render: <RadioInlineDemo />,
      code: exampleSources["radio/inline"],
    },
    {
      id: "disabled",
      title: "Disabled",
      description:
        "可以禁用单个选项（例如当前套餐不可选），也可以直接禁用整个 RadioGroup。",
      render: <RadioDisabledDemo />,
      code: exampleSources["radio/disabled"],
    },
  ],
  anatomy: `<RadioGroup defaultValue="team" aria-label="Page visibility">
  <label className="flex items-center gap-2 text-body">
    <RadioGroupItem value="team" />
    Team
  </label>
</RadioGroup>`,
  props: [
    {
      part: "RadioGroup",
      props: [
        {
          name: "value / defaultValue",
          type: "string",
          description: "受控或非受控的选中值。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "选中值变化回调。",
        },
        {
          name: "disabled / readOnly / required",
          type: "boolean",
          description: "整组禁用、只读或必填。",
        },
        {
          name: "name / form / inputRef",
          type: "表单属性 / Ref",
          description: "透传隐藏 input 的表单语义。",
        },
        {
          name: "className",
          type: "string",
          description: "默认纵向 grid gap-2；布局类可改为横向。",
        },
      ],
    },
    {
      part: "RadioGroupItem",
      props: [
        {
          name: "value",
          type: "string",
          required: true,
          description: "该选项的唯一值，提交给 RadioGroup。",
        },
        {
          name: "disabled / readOnly / required",
          type: "boolean",
          description: "单个选项的状态。",
        },
        {
          name: "inputRef",
          type: "Ref<HTMLInputElement>",
          description: "访问隐藏的原生 input。",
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
    { keys: "Arrow keys", action: "在同组选项中移动并选中" },
    { keys: "Space", action: "选中当前聚焦的选项" },
    { keys: "Tab", action: "进入 / 离开单选组" },
  ],
  stylingHooks: [
    { name: 'data-slot="radio-group"', description: "单选组容器。" },
    { name: 'data-slot="radio"', description: "单个单选项。" },
    { name: 'data-slot="radio-indicator"', description: "选中圆点容器。" },
    { name: "data-checked / data-unchecked", description: "选中状态。" },
    { name: "data-disabled", description: "禁用态。" },
    { name: "aria-invalid", description: "错误态边框和阴影。" },
    { name: "after:-inset-x-3 after:-inset-y-2", description: "扩展点击热区。" },
  ],
  classNameContract: [
    {
      part: "RadioGroup",
      accepts: "width, grid-cols-*, gap, margin, placement",
      guidance: "只改布局和列数；间距默认 8px。",
    },
    {
      part: "RadioGroupItem",
      accepts: "margin, placement, shrink-*",
      guidance: "只改布局；圆点尺寸和颜色由组件决定。",
    },
  ],
  accessibility: [
    "RadioGroup 必须有可访问名称：用 aria-label、aria-labelledby，或包在带 legend 的 fieldset 里。",
    "每个选项都要有文字标签；用 label 包裹 RadioGroupItem 或关联 Label htmlFor。",
    "单选组在 Tab 顺序里只占一个停留点，方向键在选项间移动并同时改变选择。",
    "整组禁用用 RadioGroup disabled；只禁用不可用选项时用 RadioGroupItem disabled。",
  ],
  gotchas: [
    "RadioGroupItem 必须放在 RadioGroup 内；单独渲染不会获得互斥或键盘行为。",
    "不要用 onClick 自己维护选中值；使用 value / onValueChange。",
    "与 Checkbox 不同，Radio 不能取消选择；需要可切换的独立开关请用 Checkbox 或 Switch。",
    "错误提示请通过 FieldError 或 Field 关联，而不要只在旁边写红字。",
  ],
})
