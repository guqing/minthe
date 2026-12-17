import { FieldBasicDemo } from "@/components/examples/field/basic"
import { FieldDisabledDemo } from "@/components/examples/field/disabled"
import { FieldSettingsDemo } from "@/components/examples/field/settings"
import { FieldValidationDemo } from "@/components/examples/field/validation"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "field",
  title: "Field",
  description:
    "Field、FieldLabel、FieldDescription、FieldError 和 FieldControl 负责把标签、说明、错误和表单控件关联起来，自动生成 id 和 aria 属性。",
  group: "Form controls",
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "Field 自动把 FieldLabel 和 FieldDescription 关联到内部控件，不需要手写 id 和 htmlFor。",
      render: <FieldBasicDemo />,
      code: exampleSources["field/basic"],
    },
    {
      id: "validation",
      title: "Validation",
      description:
        "validationMode=\"onChange\" 配合 validate 在输入时校验；FieldError 根据校验结果自动显示并关联到控件。",
      render: <FieldValidationDemo />,
      code: exampleSources["field/validation"],
    },
    {
      id: "disabled",
      title: "Disabled",
      description:
        "Field disabled 会禁用内部控件，并让标签与说明同步变淡；示例用 Switch 切换状态。",
      render: <FieldDisabledDemo />,
      code: exampleSources["field/disabled"],
    },
  ],
  anatomy: `<Field>
  <FieldLabel>Support email</FieldLabel>
  <Input type="email" placeholder="support@example.com" />
  <FieldDescription>Visible to customers.</FieldDescription>
  <FieldError />
</Field>`,
  props: [
    {
      part: "Field",
      props: [
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用内部控件，并让标签与说明变淡。",
        },
        {
          name: "invalid",
          type: "boolean",
          description: "外部控制的错误态；容器写入 data-invalid。",
        },
        {
          name: "name",
          type: "string",
          description: "表单字段名；优先于控件上的 name。",
        },
        {
          name: "validate",
          type: "(value, formValues) => string | string[] | null | void",
          description: "自定义校验；返回字符串或字符串数组表示错误信息。",
        },
        {
          name: "validationMode",
          type: '"onSubmit" | "onBlur" | "onChange"',
          default: '"onSubmit"',
          description: "校验触发时机。",
        },
        {
          name: "validationDebounceTime",
          type: "number",
          default: "0",
          description: "onChange 校验的防抖毫秒数。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；Field 默认纵向堆叠，间距 6px。",
        },
      ],
    },
    {
      part: "FieldLabel",
      props: [
        {
          name: "nativeLabel",
          type: "boolean",
          default: "true",
          description: "render 换成非 label 元素时设为 false，避免继承 label 行为。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换渲染元素。",
        },
      ],
    },
    {
      part: "FieldDescription",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "辅助说明文字；自动通过 aria-describedby 关联控件。",
        },
      ],
    },
    {
      part: "FieldError",
      props: [
        {
          name: "match",
          type: 'boolean | keyof ValidityState',
          description:
            "决定何时显示错误：true 始终显示；传 validity 字段名按原生校验状态匹配；省略时按 Field 校验结果显示。",
        },
      ],
    },
    {
      part: "FieldControl",
      props: [
        {
          name: "value / defaultValue / onValueChange",
          type: "string / string / (value, eventDetails) => void",
          description: "受控或非受控控件值。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "替换原生 input 元素。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在字段控件之间移动焦点" },
    { keys: "Enter", action: "提交所在表单（若存在）" },
  ],
  stylingHooks: [
    { name: 'data-slot="field"', description: "字段容器。" },
    { name: 'data-slot="field-label"', description: "标签。" },
    { name: 'data-slot="field-description"', description: "辅助说明。" },
    { name: 'data-slot="field-error"', description: "错误信息。" },
    { name: 'data-slot="field-control"', description: "原生控件。" },
    { name: "data-invalid / data-disabled / data-dirty / data-touched", description: "Field 状态属性。" },
  ],
  classNameContract: [
    {
      part: "Field",
      accepts: "width, max-width, margin, gap, grid placement",
      guidance:
        "只改宽度和布局。Field 负责纵向堆叠；不要让标签和控件横排时覆盖内部间距。",
    },
    {
      part: "FieldLabel / FieldDescription / FieldError",
      accepts: "margin, placement",
      guidance: "只改布局；字号、字重和颜色已经固定。",
    },
  ],
  accessibility: [
    "FieldLabel 会自动关联到 Field 内的控件，FieldDescription 和 FieldError 会通过 aria-describedby 关联。",
    "自定义校验返回的中文或英文错误信息会作为 FieldError 的内容；错误出现时控件保持 aria-invalid。",
    "只用 placeholder 表达字段用途是不可访问的，始终保留 FieldLabel。",
    "FieldControl 适合 Base UI 之外的组合，但 Input、Checkbox、Select 等 Base UI 控件可以直接放进 Field 并自动接入。",
  ],
  gotchas: [
    "一个 Field 只放一个主要控件；多个相关字段请用多个 Field。",
    "FieldError 不带 children 时使用 validate 返回的错误文本；外部控制的错误用 invalid + match。",
    "FieldControl 只带 text-body，不含 Input 的边框、圆角和抬升表面；要 Minthe 输入框样式请使用 Input 组件。",
    "不要在 FieldLabel 上叠 font-medium 或字号类；text-label 已经固定。",
  ],
  patterns: [
    {
      title: "Related settings fields",
      description: "多个 Field 纵向排列组成设置区域，每个字段保留自己的标签和动态说明。",
      render: <FieldSettingsDemo />,
      code: exampleSources["field/settings"],
    },
  ],
})
