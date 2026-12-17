import { CheckboxPlayground } from "@/components/playgrounds/checkbox"
import { CheckboxCheckedDemo } from "@/components/examples/checkbox/checked"
import { CheckboxGroupDemo } from "@/components/examples/checkbox/group"
import { CheckboxSelectAllDemo } from "@/components/examples/checkbox/select-all"
import { CheckboxStatesDemo } from "@/components/examples/checkbox/states"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "checkbox",
  title: "Checkbox",
  description:
    "16px 的 Base UI 复选框，带 3px 圆角、Mentha 勾选标记、扩展点击热区和 checked / unchecked / indeterminate 状态。",
  group: "Form controls",
  playground: <CheckboxPlayground />,
  examples: [
    {
      id: "checked",
      title: "Checked",
      description:
        "受控状态用 checked 和 onCheckedChange 管理；把 Checkbox 放在 label 里即可获得可点击文字。",
      render: <CheckboxCheckedDemo />,
      code: exampleSources["checkbox/checked"],
    },
    {
      id: "group",
      title: "Group",
      description:
        "多个复选框各自管理状态，示例用一个数组跟踪已选项并显示当前选择。",
      render: <CheckboxGroupDemo />,
      code: exampleSources["checkbox/group"],
    },
    {
      id: "states",
      title: "States",
      description:
        "disabled 阻止交互并降低不透明度；aria-invalid 切换到 destructive 错误态。",
      render: <CheckboxStatesDemo />,
      code: exampleSources["checkbox/states"],
    },
  ],
  anatomy: `<label className="flex items-center gap-2 text-body">
  <Checkbox checked={checked} onCheckedChange={setChecked} />
  Publish to search engines
</label>`,
  props: [
    {
      part: "Checkbox",
      props: [
        {
          name: "checked / defaultChecked",
          type: "boolean",
          description: "受控或非受控勾选状态。",
        },
        {
          name: "onCheckedChange",
          type: "(checked, eventDetails) => void",
          description: "勾选变化回调。",
        },
        {
          name: "indeterminate",
          type: "boolean",
          default: "false",
          description: "混合状态，用于“全选”父复选框；写入 data-indeterminate。",
        },
        {
          name: "disabled / readOnly",
          type: "boolean",
          default: "false",
          description: "禁用或只读；禁用会降低不透明度并阻止点击。",
        },
        {
          name: "required / name / value / form",
          type: "表单属性",
          description: "透传隐藏 input 的表单语义。",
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
    { keys: "Space", action: "切换勾选状态" },
    { keys: "Tab", action: "聚焦 / 离开复选框" },
  ],
  stylingHooks: [
    { name: 'data-slot="checkbox"', description: "根元素。" },
    { name: 'data-slot="checkbox-indicator"', description: "勾选标记容器。" },
    { name: "data-checked / data-unchecked", description: "勾选状态。" },
    { name: "data-indeterminate", description: "混合状态。" },
    { name: "aria-invalid", description: "错误态边框和阴影。" },
    { name: "after:-inset-x-3 after:-inset-y-2", description: "扩展点击热区。" },
  ],
  classNameContract: [
    {
      part: "Checkbox",
      accepts: "margin, placement, shrink-*, self-*",
      guidance:
        "只改布局。尺寸固定 16px，勾选标记和颜色由组件决定；点击热区通过 ::after 扩展。",
    },
  ],
  accessibility: [
    "每个复选框都需要可访问名称：用 label 包裹、关联 Label htmlFor，或提供 aria-label。",
    "“全选”父复选框使用 indeterminate 表达部分选中，并同步 aria-checked=\"mixed\"（Base UI 自动处理）。",
    "错误态用 aria-invalid，并在附近提供可读的错误说明。",
    "禁用项仍在 DOM 中，读屏器可以读到；不要用 CSS 隐藏禁用项。",
  ],
  gotchas: [
    "不要用 className 改尺寸或颜色；需要不同状态时使用 checked / indeterminate / disabled / aria-invalid。",
    "Checkbox 是通过 ::after 扩大点击热区的（左右各 12px、上下各 8px）；相邻复选框横向至少保留 24px、纵向至少保留 16px 间距，避免热区重叠。",
    "disabled 的复选框不提交值；需要展示但不可修改时用 readOnly。",
    "多个复选框互斥请改用 Radio；分段切换请改用 SegmentedControl。",
  ],
  patterns: [
    {
      title: "Select all",
      description:
        "用 indeterminate 表达部分选中，父复选框切换全部子项；子项变化时自动更新父状态。",
      render: <CheckboxSelectAllDemo />,
      code: exampleSources["checkbox/select-all"],
    },
  ],
})
