import { SwitchPlayground } from "@/components/playgrounds/switch"
import { SwitchBasicDemo } from "@/components/examples/switch/basic"
import { SwitchDisabledDemo } from "@/components/examples/switch/disabled"
import { SwitchSettingsRowDemo } from "@/components/examples/switch/settings-row"
import { SwitchSizesDemo } from "@/components/examples/switch/sizes"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "switch",
  title: "Switch",
  description:
    "两态开关：default 高 28px、宽 48px，sm 高 20px、宽 36px；选中轨道使用 brand 色，滑块带轻阴影。",
  group: "Form controls",
  playground: <SwitchPlayground />,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "受控开关通过 checked 和 onCheckedChange 同步，示例同时显示当前状态。",
      render: <SwitchBasicDemo />,
      code: exampleSources["switch/basic"],
    },
    {
      id: "sizes",
      title: "Sizes",
      description:
        "default 用于设置项主开关，sm 用于紧凑列表；两种尺寸共用同一状态演示联动。",
      render: <SwitchSizesDemo />,
      code: exampleSources["switch/sizes"],
    },
    {
      id: "disabled",
      title: "Disabled",
      description:
        "disabled 阻止交互并降低不透明度，关闭和打开两种状态都可读。",
      render: <SwitchDisabledDemo />,
      code: exampleSources["switch/disabled"],
    },
  ],
  anatomy: `<label className="flex items-center gap-3 text-body">
  <Switch name="assistant" defaultChecked />
  Assistant
</label>`,
  props: [
    {
      part: "Switch",
      props: [
        {
          name: "checked / defaultChecked",
          type: "boolean",
          description: "受控或非受控开关状态。",
        },
        {
          name: "onCheckedChange",
          type: "(checked, eventDetails) => void",
          description: "开关状态变化回调。",
        },
        {
          name: "size",
          type: '"default" | "sm"',
          default: '"default"',
          description: "default 高 28px，sm 高 20px；写入 data-size。",
        },
        {
          name: "disabled / readOnly / required",
          type: "boolean",
          description: "禁用、只读和必填状态。",
        },
        {
          name: "name / value / form",
          type: "表单属性",
          description: "透传隐藏 input 的表单语义。",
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
    { keys: "Space", action: "切换开关状态" },
    { keys: "Tab", action: "聚焦 / 离开开关" },
  ],
  stylingHooks: [
    { name: 'data-slot="switch"', description: "轨道根元素。" },
    { name: 'data-slot="switch-thumb"', description: "滑块。" },
    { name: 'data-size="default" | "sm"', description: "尺寸档位。" },
    { name: "data-checked / data-unchecked", description: "开关状态。" },
    { name: "data-disabled", description: "禁用态。" },
    { name: "aria-invalid", description: "错误态边框。" },
  ],
  classNameContract: [
    {
      part: "Switch",
      accepts: "margin, placement, shrink-*, self-*",
      guidance:
        "只改布局。轨道和滑块尺寸由 size 决定，选中颜色由组件决定；不要用 className 改背景或尺寸。",
    },
  ],
  accessibility: [
    "每个开关都需要可访问名称：用 label 包裹、关联 Label htmlFor，或传入 aria-label。",
    "开关在 DOM 中渲染为 role=\"switch\" 并带 aria-checked；不需要手动设置。",
    "开关立即生效；如果变更需要保存确认，说明这一点或改用 Checkbox。",
    "错误态用 aria-invalid 并通过 Field 关联错误文本。",
  ],
  gotchas: [
    "不要在 label 里再叠重排；Switch 自带扩展点击热区（::after），点击周围区域也能切换。",
    "不要用 className 改轨道宽高或颜色；紧凑场景选 size=\"sm\"。",
    "与 Checkbox 的区别：Switch 表示立即生效的开关，Checkbox 表示表单里的选择。",
    "不要给 Switch 绑定 onClick 自己做切换；使用 onCheckedChange。",
  ],
  patterns: [
    {
      title: "Settings rows",
      description: "设置页用两列布局：左侧标题与说明，右侧 Switch，状态变化即时反馈。",
      render: <SwitchSettingsRowDemo />,
      code: exampleSources["switch/settings-row"],
    },
  ],
})
