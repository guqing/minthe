import {
  ComboboxControlledDemo,
  ComboboxDemo,
  ComboboxDisabledItemDemo,
} from "@/components/examples/combobox-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "combobox",
  title: "Combobox",
  description:
    "可输入过滤的下拉选择控件，基于 Base UI Combobox，支持键盘导航、空状态、清除和受控值。",
  group: "Overlays",
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "Combobox.Input 负责输入和过滤，List 接收 items 提供的列表并渲染 Item。",
      render: <ComboboxDemo />,
      code: `<Combobox items={fruits}>
  <ComboboxInputGroup className="w-64">
    <ComboboxInput aria-label="Fruit" placeholder="Search fruit" />
    <ComboboxClear />
    <ComboboxTrigger />
  </ComboboxInputGroup>
  <ComboboxContent>
    <ComboboxEmpty>No fruit found.</ComboboxEmpty>
    <ComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>
          {item}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
    },
    {
      id: "controlled",
      title: "Controlled",
      description: "value 与 onValueChange 透传 Base UI，保留 eventDetails。",
      render: <ComboboxControlledDemo />,
      code: `const [value, setValue] = useState<string | null>("Banana")

<Combobox
  items={fruits}
  value={value}
  onValueChange={(next) => setValue(next)}
>
  ...
</Combobox>`,
    },
    {
      id: "disabled-item",
      title: "Disabled option",
      description: "单个选项禁用时保留在列表里，但不能被选择。",
      render: <ComboboxDisabledItemDemo />,
      code: `<ComboboxItem value={item} disabled={item === "Cherry"}>
  {item}
</ComboboxItem>`,
    },
  ],
  anatomy: `<Combobox items={fruits}>
  <ComboboxInputGroup>
    <ComboboxInput aria-label="Fruit" placeholder="Search fruit" />
    <ComboboxClear />
    <ComboboxTrigger />
  </ComboboxInputGroup>
  <ComboboxContent>
    <ComboboxEmpty>No fruit found.</ComboboxEmpty>
    <ComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>
          {item}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
  props: [
    {
      part: "Combobox",
      props: [
        {
          name: "items",
          type: "readonly any[]",
          description: "候选项数据；过滤、空状态和 List 渲染函数都依赖它。",
        },
        {
          name: "value / defaultValue",
          type: "Value | Value[] | null",
          description: "受控或非受控的选中值。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "选中值变化回调。",
        },
        {
          name: "onInputValueChange",
          type: "(inputValue, eventDetails) => void",
          description: "输入框文本变化回调。",
        },
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的弹层开关。",
        },
        {
          name: "multiple",
          type: "boolean",
          default: "false",
          description: "开启多选，值变为数组。",
        },
        {
          name: "itemToStringLabel",
          type: "(item) => string",
          description: "对象值转换为输入框显示文本（{value,label} 结构自动识别）。",
        },
      ],
    },
    {
      part: "ComboboxInputGroup / ComboboxInput",
      props: [
        {
          name: "aria-label / aria-invalid",
          type: "string / boolean",
          description: "Input 必须有可访问名称；无效态使用 destructive 描边。",
        },
        {
          name: "placeholder",
          type: "string",
          description: "输入框占位文本。",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "禁用输入。",
        },
      ],
    },
    {
      part: "ComboboxTrigger / ComboboxClear",
      props: [
        {
          name: "aria-label",
          type: "string",
          default: '"Toggle options" / "Clear selection"',
          description: "图标按钮的可访问名称，可覆盖。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "替换触发元素；不是 <button> 时加 nativeButton={false}。",
        },
      ],
    },
    {
      part: "ComboboxContent",
      props: [
        {
          name: "side / align",
          type: '"top" | "bottom" ... / "start" | "center" | "end"',
          default: '"bottom" / "start"',
          description: "弹层定位。",
        },
        {
          name: "sideOffset / alignOffset",
          type: "number",
          default: "4 / 0",
          description: "弹层偏移量。",
        },
      ],
    },
    {
      part: "ComboboxItem",
      props: [
        {
          name: "value",
          type: "any",
          description: "选项值，和 Root 的 items 项对应。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用该选项。",
        },
      ],
    },
    {
      part: "ComboboxEmpty / ComboboxGroup / ComboboxGroupLabel / ComboboxLabel / ComboboxSeparator",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；排版和颜色由组件决定。",
        },
      ],
    },
  ],
  keys: [
    { keys: "ArrowDown / ArrowUp", action: "打开列表并移动高亮项" },
    { keys: "Enter", action: "选择高亮项并关闭弹层" },
    { keys: "Escape", action: "关闭弹层，保留输入内容" },
    { keys: "输入字符", action: "过滤候选项" },
    { keys: "Tab", action: "关闭弹层并离开输入框" },
  ],
  stylingHooks: [
    { name: 'data-slot="combobox-input-group"', description: "输入框外壳。" },
    { name: 'data-slot="combobox-input"', description: "实际 input 元素。" },
    { name: 'data-slot="combobox-content"', description: "弹层容器。" },
    { name: 'data-slot="combobox-item"', description: "单个候选项。" },
    { name: "data-highlighted", description: "当前高亮项。" },
    { name: "data-selected", description: "当前选中项。" },
    { name: "data-disabled", description: "禁用态。" },
    { name: "data-empty", description: "列表为空（List 状态）。" },
    { name: "focus-within:shadow-focus-ring", description: "输入组获得焦点时的焦点环。" },
  ],
  classNameContract: [
    {
      part: "ComboboxInputGroup",
      accepts: "width, margin, grid placement",
      guidance: "只改宽度和放置；高度、边框和圆角由组件决定。",
    },
    {
      part: "ComboboxInput",
      accepts: "placement, cursor-*",
      guidance: "不要改高度、边框或字号。",
    },
    {
      part: "ComboboxContent",
      accepts: "position, z-index, max-height, margin",
      guidance: "弹层背景、阴影和圆角由组件决定。",
    },
    {
      part: "ComboboxItem",
      accepts: "margin, grid",
      guidance: "不要改颜色和圆角，高亮走 data-highlighted。",
    },
  ],
  accessibility: [
    "ComboboxInput 必须有 aria-label 或关联 label；它对外暴露 role=\"combobox\" 和 aria-expanded。",
    "ComboboxEmpty 需要保持挂载，Base UI 依赖它向读屏器播报空结果。",
    "ComboboxTrigger / ComboboxClear 是图标按钮，默认带 aria-label，可在调用处覆盖。",
    "列表项使用 role=\"option\"，选中状态通过 aria-selected 暴露。",
  ],
  gotchas: [
    "必须传 items，并且用 ComboboxList 的渲染函数渲染，过滤和空状态才会生效。",
    "ComboboxItem 的 value 必须类型一致；对象值请传 itemToStringLabel。",
    "ComboboxEmpty 不要用条件渲染移除节点，否则读屏器播报会丢失。",
    "render 换成非 <button> 时加 nativeButton={false}。",
  ],
  patterns: [
    {
      title: "搜索选择",
      description: "输入过滤，点击或回车确认，始终保留清除入口。",
      render: <ComboboxDemo />,
      code: `<Combobox items={fruits}>
  <ComboboxInputGroup>
    <ComboboxInput aria-label="Fruit" placeholder="Search fruit" />
    <ComboboxClear />
    <ComboboxTrigger />
  </ComboboxInputGroup>
  <ComboboxContent>
    <ComboboxEmpty>No fruit found.</ComboboxEmpty>
    <ComboboxList>
      {(item: string) => (
        <ComboboxItem key={item} value={item}>{item}</ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
    },
  ],
})
