import { LabelBasicDemo } from "@/components/examples/label/basic"
import { LabelDisabledDemo } from "@/components/examples/label/disabled"
import { LabelRequiredDemo } from "@/components/examples/label/required"
import { LabelWithControlDemo } from "@/components/examples/label/with-control"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "label",
  title: "Label",
  description:
    "14px、500 字重的字段标签，支持 htmlFor 关联、禁用态变淡和包裹自定义控件。",
  group: "Form controls",
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "通过 htmlFor 关联输入框 id，点击标签会把焦点移到控件。",
      render: <LabelBasicDemo />,
      code: exampleSources["label/basic"],
    },
    {
      id: "disabled",
      title: "Disabled",
      description:
        "祖先带 group 与 data-disabled=\"true\" 时标签自动降到 50% 不透明度；也可通过 peer-disabled 跟随同级控件。",
      render: <LabelDisabledDemo />,
      code: exampleSources["label/disabled"],
    },
    {
      id: "with-control",
      title: "With a switch",
      description:
        "Label 的 htmlFor 同样可以关联 Switch 等带有 id 的控件，点击标签即可切换。",
      render: <LabelWithControlDemo />,
      code: exampleSources["label/with-control"],
    },
  ],
  anatomy: `<Label htmlFor="project-name">Project name</Label>
<Input id="project-name" />`,
  props: [
    {
      part: "Label",
      props: [
        {
          name: "htmlFor",
          type: "string",
          description: "关联的表单控件 id。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "标签文本，可包含必填星号等装饰内容。",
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
    {
      keys: "Tab",
      action: "Label 本身不进入 Tab 顺序；焦点直接落到它关联的表单控件。",
    },
  ],
  stylingHooks: [
    { name: 'data-slot="label"', description: "根元素。" },
    {
      name: "group-data-[disabled=true]",
      description: "祖先 group 标记禁用时自动变淡。",
    },
    { name: "peer-disabled", description: "同级控件带 peer 且禁用时自动变淡。" },
  ],
  classNameContract: [
    {
      part: "Label",
      accepts: "margin, placement, width",
      guidance: "只改布局；字号、字重、颜色和对齐方式已经固定。",
    },
  ],
  accessibility: [
    "每个表单控件都应有可见标签；用 htmlFor + id 或包裹控件建立关联。",
    "必填星号是装饰，给星号加 aria-hidden=\"true\"，并保留 required 属性。",
    "禁用态变淡只是视觉提示；控件本身仍需设置 disabled。",
  ],
  gotchas: [
    "不要叠 font-medium 或 text-sm；Label 已经使用 text-label（14px / 500）。",
    "Label 默认是 flex + items-center + gap-1.5；需要纵向布局时放在外层容器里。",
    "如果控件类型本身带按钮语义（如 Select、Combobox trigger），优先使用 FieldLabel 的 nativeLabel={false} 或遵循对应组件文档。",
  ],
  patterns: [
    {
      title: "Required marker",
      description:
        "必填标记放在标签文字后面并用 aria-hidden 隐藏，同时给控件加 required 和说明。",
      render: <LabelRequiredDemo />,
      code: exampleSources["label/required"],
    },
  ],
})
