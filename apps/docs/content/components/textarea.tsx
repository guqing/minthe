import { TextareaBasicDemo } from "@/components/examples/textarea/basic"
import { TextareaFieldDemo } from "@/components/examples/textarea/field"
import { TextareaStatesDemo } from "@/components/examples/textarea/states"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "textarea",
  title: "Textarea",
  description:
    "多行文本字段，共享 Input 的抬升表面、焦点环和 invalid 状态；高度随内容自动增长，并与 Label / Field 结构配合。",
  group: "Form controls",
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "非受控或受控高度由内容决定（field-sizing-content）；示例统计当前字符数。",
      render: <TextareaBasicDemo />,
      code: exampleSources["textarea/basic"],
    },
    {
      id: "states",
      title: "Invalid and disabled",
      description:
        "aria-invalid 切换到 destructive 边框；disabled 阻止输入并降低不透明度。",
      render: <TextareaStatesDemo />,
      code: exampleSources["textarea/states"],
    },
  ],
  anatomy: `<Textarea
  rows={3}
  placeholder="Write a short description for this page."
/>`,
  props: [
    {
      part: "Textarea",
      props: [
        {
          name: "value / defaultValue",
          type: "string",
          description: "受控或非受控文本值。",
        },
        {
          name: "onChange",
          type: "(event) => void",
          description: "原生 textarea change 回调。",
        },
        {
          name: "rows",
          type: "number",
          description: "初始最小行数；field-sizing-content 会随内容增长。",
        },
        {
          name: "placeholder / name / maxLength",
          type: "原生 textarea 属性",
          description: "原样透传。",
        },
        {
          name: "disabled / readOnly / required",
          type: "boolean",
          description: "禁用、只读和必填状态。",
        },
        {
          name: "aria-invalid",
          type: "boolean",
          description: "错误态；边框和阴影切到 destructive。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受宽度、margin 等布局类。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦 / 离开字段" },
    { keys: "Enter", action: "插入换行（原生 textarea 行为）" },
  ],
  stylingHooks: [
    { name: 'data-slot="textarea"', description: "根元素。" },
    { name: "aria-invalid", description: "错误态边框和阴影。" },
    { name: "focus-visible:shadow-focus-ring", description: "焦点环。" },
    { name: "disabled:opacity-50", description: "禁用态。" },
  ],
  classNameContract: [
    {
      part: "Textarea",
      accepts: "width, max-width, margin, placement, min-height",
      guidance:
        "只改宽度、布局和最小高度。边框、圆角、背景和内边距由组件决定。",
    },
  ],
  accessibility: [
    "用 Label、FieldLabel 或 aria-label 提供可访问名称。",
    "错误态同时设置 aria-invalid，并通过 aria-describedby 关联错误说明。",
    "需要只读展示时用 readOnly；disabled 字段不会提交且不可聚焦。",
  ],
  gotchas: [
    "不要在 className 上写固定 height；field-sizing-content 已经按内容调整高度。",
    "不用 className 改边框或背景颜色，invalid 状态走 aria-invalid。",
    "字符计数属于调用方 UI，组件不会自动渲染。",
  ],
  patterns: [
    {
      title: "Inside a field",
      description: "与 Input 一样，Textarea 放在 Field 里自动获得标签和说明关联。",
      render: <TextareaFieldDemo />,
      code: exampleSources["textarea/field"],
    },
  ],
})
