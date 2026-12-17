import {
  DateRangePickerDemo,
  DateRangePickerFormatDemo,
} from "@/components/examples/date-range-picker-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "date-range-picker",
  title: "Date range picker",
  description:
    "基于 @internationalized/date 和 Popover 的单月范围选择器：左侧预设列表与单月范围日历并排，支持两次点击选范围、悬停预览、roving tabindex 和键盘导航。",
  group: "Overlays",
  examples: [
    {
      id: "basic",
      title: "Range with presets",
      description:
        "presets 放在根节点上；点击预设会立即写入范围并关闭弹层，侧边栏与日历并排显示。",
      render: <DateRangePickerDemo />,
      code: `import { parseDate } from "@internationalized/date"

const [range, setRange] = React.useState({
  start: parseDate("2026-03-10"),
  end: parseDate("2026-03-16"),
})

<DateRangePicker
  value={range}
  onValueChange={setRange}
  presets={[
    {
      label: "Mar 10 – Mar 16",
      range: {
        start: parseDate("2026-03-10"),
        end: parseDate("2026-03-16"),
      },
    },
    {
      label: "Single day",
      range: () => ({
        start: parseDate("2026-03-20"),
        end: parseDate("2026-03-20"),
      }),
    },
  ]}
>
  <DateRangePickerTrigger />
  <DateRangePickerContent />
</DateRangePicker>`,
    },
    {
      id: "custom-format",
      title: "Custom format",
      description: "没有 presets 时内容区只渲染日历；用 format 自定义触发器上的范围文本。",
      render: <DateRangePickerFormatDemo />,
      code: `<DateRangePicker value={range} onValueChange={setRange}>
  <DateRangePickerTrigger
    format={(current) =>
      current.start && current.end
        ? \`\${current.start} → \${current.end}\`
        : "Choose a range"
    }
  />
  <DateRangePickerContent />
</DateRangePicker>`,
    },
    {
      id: "keyboard",
      title: "Keyboard selection",
      description:
        "焦点在日历时用方向键移动日期，Enter/Space 第一次设置起点、第二次设置终点并关闭。",
      code: `// 聚焦某天后：
// ArrowRight 移动到下一天
// Enter 设置 start，再移动到另一天按 Enter 完成 range`,
    },
  ],
  anatomy: `<DateRangePicker
  value={range}
  onValueChange={setRange}
  presets={presets}
>
  <DateRangePickerTrigger />
  <DateRangePickerContent>
    <DateRangePickerPresets />
    <DateRangePickerCalendar />
  </DateRangePickerContent>
</DateRangePicker>`,
  props: [
    {
      part: "DateRangePicker",
      props: [
        {
          name: "value / defaultValue",
          type: "DateRange（{ start, end }）",
          description: "受控值或非受控初始值；两端都可以是 null。",
        },
        {
          name: "onValueChange",
          type: "(range: DateRange) => void",
          description: "选择起点、终点或预设时触发。",
        },
        {
          name: "presets",
          type: "DateRangePreset[]",
          default: "[]",
          description:
            "预设列表，每项包含 label 和 range；range 可以是对象或点击时求值的函数。",
        },
        {
          name: "minValue / maxValue",
          type: "CalendarDate",
          description: "可选日期边界。",
        },
        {
          name: "open / defaultOpen / onOpenChange",
          type: "boolean / boolean / (open, eventDetails) => void",
          description: "Popover 展开状态；保留 Base UI 的事件详情。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用触发器、预设和日期按钮。",
        },
        {
          name: "locale",
          type: "string",
          default: '"en-US"',
          description: "月份、星期和日期 aria-label 使用的 locale。",
        },
        {
          name: "weekStartsOn",
          type: 'DayOfWeek（"sun" | "mon" | ...）',
          default: '"sun"',
          description: "每周第一天。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "DateRangePickerTrigger、DateRangePickerContent 等 parts。",
        },
      ],
    },
    {
      part: "DateRangePickerTrigger",
      props: [
        {
          name: "placeholder",
          type: "string",
          default: '"Pick a date range"',
          description: "未选择范围时显示的文本。",
        },
        {
          name: "format",
          type: "(range: DateRange) => string",
          description: "自定义触发器文本；默认显示短日期区间，单日合并为一天。",
        },
        {
          name: "render / nativeButton",
          type: "ReactElement | function / boolean",
          description: "替换触发元素；非 button 元素设置 nativeButton={false}。",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "覆盖根节点的 disabled。",
        },
      ],
    },
    {
      part: "DateRangePickerContent",
      props: [
        {
          name: "align / sideOffset",
          type: "Popover 定位属性",
          default: '"start" / 4',
          description: "透传 PopoverContent 的定位参数。",
        },
        {
          name: "initialFocus",
          type: "Popover 的 initialFocus",
          description: "默认打开时聚焦当前 roving 焦点所在的日期单元格；可覆盖。",
        },
        {
          name: "children",
          type: "ReactNode",
          description:
            "不传时渲染左侧 DateRangePickerPresets（有预设时）和右侧 DateRangePickerCalendar。",
        },
      ],
    },
    {
      part: "DateRangePickerPresets",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局和间距类；没有 presets 时返回 null。",
        },
      ],
    },
    {
      part: "DateRangePickerCalendar",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；单月网格和选中样式由组件控制。",
        },
      ],
    },
  ],
  keys: [
    { keys: "ArrowLeft / ArrowRight", action: "焦点前后移动一天，可跨月" },
    { keys: "ArrowUp / ArrowDown", action: "焦点前后移动一周" },
    { keys: "Home / End", action: "跳到本周第一天或最后一天" },
    { keys: "PageUp / PageDown", action: "切换到上个月或下个月" },
    { keys: "Shift + PageUp / PageDown", action: "切换到上一年或下一年" },
    { keys: "Enter / Space", action: "第一次设置起点，第二次设置终点并关闭" },
    { keys: "Escape", action: "关闭弹层并恢复触发器焦点" },
  ],
  stylingHooks: [
    { name: 'data-slot="popover-trigger" / data-component="date-range-picker-trigger"', description: "触发按钮，保留 PopoverTrigger 的 data-slot 并带 data-placeholder。" },
    { name: 'data-slot="popover-content" / data-component="date-range-picker-content"', description: "Popover 弹出层，保留 PopoverContent 的 data-slot。" },
    { name: 'data-slot="date-range-picker-presets"', description: "预设列表容器。" },
    { name: 'data-slot="button" / data-component="date-range-picker-preset"', description: "预设按钮，保留 Button 的 data-slot，带 aria-pressed 和 data-active。" },
    { name: 'data-slot="date-range-picker-day"', description: "日期按钮；带 data-date、data-in-range、data-range-start、data-range-end、data-selected、data-today、data-outside-month。" },
    { name: "aria-selected", description: "范围内日期单元格为 true。" },
    { name: 'data-slot="date-range-picker-title"', description: "月份标题，带 aria-live=\"polite\"。" },
  ],
  classNameContract: [
    {
      part: "DateRangePicker",
      accepts: "无 DOM 输出；布局写在触发器或外层容器上",
      guidance: "它是上下文和 Popover 根节点。",
    },
    {
      part: "DateRangePickerTrigger",
      accepts: "width, margin, layout",
      guidance: "默认 w-full h-8；不要覆盖颜色、圆角、边框和焦点环。",
    },
    {
      part: "DateRangePickerContent",
      accepts: "layout, width, padding",
      guidance: "默认 w-auto p-3；预设和日历默认横向排列。",
    },
    {
      part: "DateRangePickerPresets",
      accepts: "width, min-width, gap, padding",
      guidance: "默认 min-w-32 并带右侧分隔线。",
    },
    {
      part: "DateRangePickerCalendar",
      accepts: "margin, layout",
      guidance: "宽度由 7 列 32px 日期按钮决定。",
    },
  ],
  accessibility: [
    "预设列表是带 aria-label=\"Presets\" 的 group，每个预设按钮用 aria-pressed 表示当前选中范围。",
    "日历使用 role=\"grid\"，范围开始、结束和范围内日期单元格 aria-selected=\"true\"。",
    "同月只有一个日期按钮 tabIndex=0，方向键和 PageUp/PageDown 会移动焦点并切换月份。",
    "触发按钮显示完整范围文本，可访问名称随选择更新；placeholder 用 muted 文本提示未选择。",
    "打开弹层时焦点直接进入当前 roving 焦点所在的日期单元格；在 DirectionProvider direction=\"rtl\" 中左右方向键按 RTL 布局交换。",
  ],
  gotchas: [
    "第一次点击后 onValueChange 收到 { start, end: null } 且弹层保持打开；第二次点击才补齐 end 并关闭。",
    "受控模式下如果父组件没有回写第一次的 start，第二次点击会被当成新的起点；请同步更新 value。",
    "第二次点击早于起点的日期会把该日期设为新起点并继续等待终点，而不是自动交换顺序。",
    "presets 的 range 函数只在渲染和点击时求值；使用 today() 做相对日期时要注意 SSR 与客户端可能跨日不一致，弹层内容在客户端交互后再展示。",
    "只有一个月的网格；预设区域没有提供的 presets 时不渲染，也不占位。",
  ],
  patterns: [
    {
      title: "Relative presets",
      description: "用函数在点击时计算相对今天的范围，避免跨日缓存。",
      code: `import { today, getLocalTimeZone } from "@internationalized/date"

const presets = [
  {
    label: "Today",
    range: () => {
      const now = today(getLocalTimeZone())
      return { start: now, end: now }
    },
  },
  {
    label: "Last 7 days",
    range: () => {
      const now = today(getLocalTimeZone())
      return { start: now.subtract({ days: 6 }), end: now }
    },
  },
]`,
    },
    {
      title: "Formatted range trigger",
      description: "范围格式化函数拿到的是当前 DateRange，可以自行处理未完成状态。",
      render: <DateRangePickerFormatDemo />,
      code: `<DateRangePickerTrigger
  format={(current) =>
    current.start && current.end
      ? \`\${current.start} → \${current.end}\`
      : "Choose a range"
  }
/>`,
    },
    {
      title: "Start-only default",
      description: "默认值允许只有 start，打开后会从该日期开始等待第二次点击。",
      code: `<DateRangePicker
  defaultValue={{ start: parseDate("2026-03-15"), end: null }}
>
  <DateRangePickerTrigger />
  <DateRangePickerContent />
</DateRangePicker>`,
    },
  ],
})
