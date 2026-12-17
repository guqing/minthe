import { SelectPlayground } from "@/components/playgrounds/select"
import {
  SelectControlledDemo,
  SelectDemo,
  SelectDisabledDemo,
  SelectGroupedDemo,
} from "@/components/examples/select-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "select",
  title: "Select",
  description:
    "从预定义选项里选一个值的下拉控件，基于 Base UI Select，支持分组、分隔线、受控值和非受控值。",
  group: "Overlays",
  playground: <SelectPlayground />,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "传 items 让 SelectValue 显示选项 label；触发按钮必须有可访问名称。",
      render: <SelectDemo />,
      code: `<Select items={frameworks} defaultValue="next">
  <SelectTrigger aria-label="Framework" className="w-56">
    <SelectValue placeholder="Choose framework" />
  </SelectTrigger>
  <SelectContent>
    {frameworks.map((item) => (
      <SelectItem key={item.value} value={item.value}>
        {item.label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>`,
    },
    {
      id: "grouped",
      title: "Grouped",
      description: "用 SelectGroup、SelectLabel 和 SelectSeparator 组织长列表。",
      render: <SelectGroupedDemo />,
      code: `<SelectContent>
  <SelectGroup>
    <SelectLabel>Fruit</SelectLabel>
    <SelectItem value="gala">Gala</SelectItem>
    <SelectItem value="fuji">Fuji</SelectItem>
  </SelectGroup>
  <SelectSeparator />
  <SelectGroup>
    <SelectLabel>Vegetable</SelectLabel>
    <SelectItem value="carrot">Carrot</SelectItem>
  </SelectGroup>
</SelectContent>`,
    },
    {
      id: "controlled",
      title: "Controlled",
      description:
        "value 与 onValueChange 原样透传 Base UI；不要同时依赖内部状态更新显示。",
      render: <SelectControlledDemo />,
      code: `const [framework, setFramework] = useState<string | null>("next")

<Select
  items={frameworks}
  value={framework}
  onValueChange={(value) => setFramework(value)}
>
  ...
</Select>`,
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "disabled 同时设置 data-disabled 和禁用交互。",
      render: <SelectDisabledDemo />,
      code: `<Select items={frameworks} defaultValue="next" disabled>
  ...
</Select>`,
    },
  ],
  anatomy: `<Select items={frameworks} defaultValue="next">
  <SelectTrigger aria-label="Framework">
    <SelectValue placeholder="Choose framework" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Frameworks</SelectLabel>
      <SelectItem value="next">Next.js</SelectItem>
      <SelectItem value="remix">Remix</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectItem value="astro">Astro</SelectItem>
  </SelectContent>
</Select>`,
  props: [
    {
      part: "Select",
      props: [
        {
          name: "items",
          type: "Record<string, ReactNode> | ReadonlyArray<{ label, value }>",
          description: "选项数据，供 SelectValue 解析并显示当前选项的 label。",
        },
        {
          name: "value / defaultValue",
          type: "Value | null",
          description: "受控或非受控的选中值。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "选中值变化回调，保留 Base UI 的 eventDetails。",
        },
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的弹层开关。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "弹层开关回调。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用整个选择器。",
        },
        {
          name: "multiple",
          type: "boolean",
          default: "false",
          description: "允许多选，值变为数组。",
        },
      ],
    },
    {
      part: "SelectTrigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "替换触发元素。render 不是 <button> 时加 nativeButton={false}。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受宽度、margin、grid 等布局类。",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "禁用触发按钮。",
        },
      ],
    },
    {
      part: "SelectValue",
      props: [
        {
          name: "placeholder",
          type: "ReactNode",
          description: "没有选中值时显示的内容。",
        },
        {
          name: "children",
          type: "ReactNode | (value) => ReactNode",
          description: "自定义当前值的渲染。",
        },
      ],
    },
    {
      part: "SelectContent",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          default: '"bottom"',
          description: "相对触发器的弹出方向。",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"start"',
          description: "对齐方式。",
        },
        {
          name: "sideOffset / alignOffset",
          type: "number",
          default: "4 / 0",
          description: "弹层偏移量。",
        },
        {
          name: "alignItemWithTrigger",
          type: "boolean",
          default: "false",
          description:
            "为 true 时让选中项与触发器文字对齐；Minthe 默认关闭以保持稳定位置。",
        },
      ],
    },
    {
      part: "SelectItem",
      props: [
        {
          name: "value",
          type: "any",
          description: "选项值，和 value / onValueChange 对应。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用该选项。",
        },
        {
          name: "label",
          type: "string",
          description: "键盘文本导航使用的标签，默认取子文本。",
        },
      ],
    },
    {
      part: "SelectGroup / SelectLabel / SelectSeparator",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；内边距、字号和颜色由组件决定。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Enter / Space", action: "打开弹层" },
    { keys: "ArrowDown / ArrowUp", action: "打开并移动高亮项" },
    { keys: "Home / End", action: "跳到首项 / 末项" },
    { keys: "Enter", action: "选中高亮项并关闭" },
    { keys: "Escape", action: "关闭弹层并把焦点还给触发器" },
    { keys: "字符键", action: "按选项文本跳转" },
  ],
  stylingHooks: [
    { name: 'data-slot="select-trigger"', description: "触发按钮。" },
    { name: 'data-slot="select-content"', description: "弹层容器。" },
    { name: 'data-slot="select-item"', description: "单个选项。" },
    { name: "data-popup-open", description: "触发器/弹层处于打开态。" },
    { name: "data-placeholder", description: "触发器当前显示占位内容。" },
    { name: "data-highlighted", description: "键盘或指针高亮的选项。" },
    { name: "data-selected", description: "当前选中的选项。" },
    { name: "data-disabled", description: "禁用态。" },
    { name: "focus-visible:shadow-focus-ring", description: "1px 内环 + 2px 外环。" },
  ],
  classNameContract: [
    {
      part: "SelectTrigger",
      accepts: "width, margin, grid placement, cursor-*",
      guidance:
        "只改宽度和布局。高度、边框、圆角、背景和 p-* 由组件决定。",
    },
    {
      part: "SelectContent",
      accepts: "position, z-index, max-height, margin",
      guidance: "仅用于布局覆盖；弹层背景、阴影和圆角由组件决定。",
    },
    {
      part: "SelectItem / SelectLabel / SelectGroup / SelectSeparator",
      accepts: "margin, grid, scroll-mt-*",
      guidance: "不要改颜色、圆角、字号或字重，用 variant 或默认样式。",
    },
  ],
  accessibility: [
    "SelectTrigger 必须有可访问名称：用 aria-label 或关联的 Field / Label。",
    "弹层打开时焦点在 listbox 内，Escape 关闭并把焦点还给触发器。",
    "选项通过 role=\"option\" 和 aria-selected 暴露选中状态，base UI 会维护 aria-activedescendant。",
    "禁用选项仍可被读屏浏览，但不能被选择。",
  ],
  gotchas: [
    "SelectItem 只能放在 SelectContent 内；不要单独渲染。",
    "传 items（或给 SelectValue 自定义 children），否则触发器可能显示原始 value 而不是 label。",
    "alignItemWithTrigger 默认 true 会覆盖 trigger，Minthe 默认设为 false；需要重叠对齐时再打开。",
    "render 换成非 <button> 元素时记得 nativeButton={false}。",
  ],
  patterns: [
    {
      title: "表单字段",
      description:
        "用 Field + FieldLabel 关联触发器；触发器已有 aria-label 时可省略标签。",
      code: `<Field>
  <FieldLabel>Framework</FieldLabel>
  <Select items={frameworks}>
    <SelectTrigger>
      <SelectValue placeholder="Choose framework" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="next">Next.js</SelectItem>
    </SelectContent>
  </Select>
</Field>`,
    },
  ],
})
