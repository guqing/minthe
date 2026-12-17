import { InputPlayground } from "@/components/playgrounds/input"
import { InputAlignFontDemo } from "@/components/examples/input/align-font"
import { InputBasicDemo } from "@/components/examples/input/basic"
import { InputFieldDemo } from "@/components/examples/input/field"
import { InputInvalidDemo } from "@/components/examples/input/invalid"
import { InputStatesDemo } from "@/components/examples/input/states"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "input",
  title: "Input",
  description:
    "抬升表面上的单行字段，基于 Base UI Input，带 Mentha 焦点环、invalid 状态，以及 align / font 两个排版 prop。",
  group: "Form controls",
  playground: <InputPlayground />,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "受控值通过 value 和 onValueChange 同步；输入内容立即反映在状态里。",
      render: <InputBasicDemo />,
      code: exampleSources["input/basic"],
    },
    {
      id: "invalid",
      title: "Invalid",
      description:
        "aria-invalid 切换为 destructive 边框与阴影；用 aria-describedby 把错误说明关联到输入框。",
      render: <InputInvalidDemo />,
      code: exampleSources["input/invalid"],
    },
    {
      id: "states",
      title: "Disabled, read-only and invalid",
      description:
        "disabled 降低不透明度并阻止交互；readOnly 保留焦点和选择能力；invalid 只改边框与阴影。",
      render: <InputStatesDemo />,
      code: exampleSources["input/states"],
    },
    {
      id: "align-font",
      title: "Align and font",
      description:
        "数值用 align=\"end\" 右对齐并启用等宽数字；标识符用 font=\"code\" 显示等宽字体。",
      render: <InputAlignFontDemo />,
      code: exampleSources["input/align-font"],
    },
  ],
  anatomy: `<Input
  type="email"
  placeholder="you@example.com"
  align="start"
  font="body"
  aria-invalid={hasError}
/>`,
  props: [
    {
      part: "Input",
      props: [
        {
          name: "value / defaultValue",
          type: "string",
          description: "受控或非受控值，透传 Base UI Input。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "值变化回调；eventDetails 保留 Base UI 的事件细节。",
        },
        {
          name: "align",
          type: '"start" | "end"',
          default: '"start"',
          description:
            "文本对齐方式。end 时右对齐并使用 tabular-nums，适合数值；写入 data-align。",
        },
        {
          name: "font",
          type: '"body" | "code"',
          default: '"body"',
          description:
            "文字字体。code 时使用等宽字体与 13px 代码字号；写入 data-font。",
        },
        {
          name: "aria-invalid",
          type: "boolean",
          description: "错误态；边框和阴影切到 destructive。",
        },
        {
          name: "type / placeholder / name / autoComplete",
          type: "原生 input 属性",
          description: "原样透传，遵循表单语义。",
        },
        {
          name: "disabled / readOnly / required",
          type: "boolean",
          description: "禁用、只读和必填状态。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受宽度、margin、position 等布局类。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦 / 离开输入框" },
    { keys: "Cmd/Ctrl + A", action: "全选文本" },
    { keys: "Enter", action: "提交所在表单（若存在）" },
  ],
  stylingHooks: [
    { name: 'data-slot="input"', description: "根元素。" },
    { name: 'data-align="start" | "end"', description: "当前对齐方式。" },
    { name: 'data-font="body" | "code"', description: "当前字体。" },
    { name: "aria-invalid", description: "错误态边框和阴影。" },
    { name: "focus-visible:shadow-focus-ring", description: "焦点环。" },
  ],
  classNameContract: [
    {
      part: "Input",
      accepts: "width, max-width, margin, placement, flex-*",
      guidance:
        "只改宽度和布局。高度、圆角、边框颜色、背景、对齐和字体分别由组件或 align / font 决定。",
    },
  ],
  accessibility: [
    "始终提供可见标签（Label 或 FieldLabel）；没有可见标签时用 aria-label，不要把 placeholder 当标签。",
    "错误态同时设置 aria-invalid，并用 aria-describedby 指向错误文本。",
    "需要说明但不可编辑时用 readOnly，不要用 disabled 隐藏可读文本。",
    "Input 直接配合 Field 使用，Base UI 会自动关联标签和校验状态。",
  ],
  gotchas: [
    "不要用 className 写 text-right、font-mono 或 text-code-sm；用 align / font prop。",
    "aria-invalid 在 React 中按布尔属性传入，不要写字符串 \"false\"。",
    "Input 已经有抬升表面和阴影；不要再用 className 覆盖背景或边框。",
    "enabled 状态下 type=\"number\" 的浏览器步进器样式不在设计系统内；需要数值输入时优先参考 Number input。",
  ],
  patterns: [
    {
      title: "Inside a field",
      description:
        "把 Input 放进 Field，由 Field 关联标签、说明和错误；说明文字可以随输入实时更新。",
      render: <InputFieldDemo />,
      code: exampleSources["input/field"],
    },
  ],
})
