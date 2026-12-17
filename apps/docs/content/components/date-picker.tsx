import {
  DatePickerConstraintsDemo,
  DatePickerDemo,
  DatePickerRenderTriggerDemo,
} from "@/components/examples/date-picker-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "date-picker",
  title: "Date picker",
  description:
    "基于 @internationalized/date 和 Popover 的单月日期选择器：自建语义表格网格，支持 roving tabindex、方向键和 PageUp/PageDown 键盘导航。",
  group: "Overlays",
  examples: [
    {
      id: "basic",
      title: "Controlled date",
      description:
        "value 和 onValueChange 使用 CalendarDate；不传值时打开日历会定位到今天。",
      render: <DatePickerDemo />,
      code: `import { parseDate, type CalendarDate } from "@internationalized/date"

const [value, setValue] = React.useState<CalendarDate | null>(
  parseDate("2026-03-15")
)

<DatePicker value={value} onValueChange={setValue}>
  <DatePickerTrigger />
  <DatePickerContent />
</DatePicker>`,
    },
    {
      id: "constraints",
      title: "Min and max",
      description:
        "minValue/maxValue 之外的日期会被禁用；当整月都超出范围时对应的月份切换按钮也会禁用。",
      render: <DatePickerConstraintsDemo />,
      code: `<DatePicker
  defaultValue={parseDate("2026-03-15")}
  minValue={parseDate("2026-03-05")}
  maxValue={parseDate("2026-03-25")}
>
  <DatePickerTrigger placeholder="Choose a date" />
  <DatePickerContent />
</DatePicker>`,
    },
    {
      id: "render-trigger",
      title: "Custom trigger",
      description:
        "用 render 替换触发器元素；渲染非 button 元素时传 nativeButton={false}。",
      render: <DatePickerRenderTriggerDemo />,
      code: `<DatePicker defaultValue={parseDate("2026-03-15")}>
  <DatePickerTrigger
    render={<a href="#date" />}
    nativeButton={false}
  />
  <DatePickerContent />
</DatePicker>`,
    },
  ],
  anatomy: `<DatePicker defaultValue={parseDate("2026-03-15")}>
  <DatePickerTrigger />
  <DatePickerContent>
    <DatePickerCalendar />
  </DatePickerContent>
</DatePicker>`,
  props: [
    {
      part: "DatePicker",
      props: [
        {
          name: "value / defaultValue",
          type: "CalendarDate | null",
          description: "受控值或非受控初始值；null 表示未选择。",
        },
        {
          name: "onValueChange",
          type: "(value: CalendarDate | null) => void",
          description: "选中日期或清除时触发。",
        },
        {
          name: "minValue / maxValue",
          type: "CalendarDate",
          description: "可选日期边界。",
        },
        {
          name: "open / defaultOpen / onOpenChange",
          type: "boolean / boolean / (open, eventDetails) => void",
          description: "Popover 展开状态；onOpenChange 保留 reason 和 eventDetails。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用触发器和日期按钮。",
        },
        {
          name: "locale",
          type: "string",
          default: '"en-US"',
          description: "月份标题、星期和日期 aria-label 的 Intl locale。",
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
          description: "DatePickerTrigger、DatePickerContent 等 parts。",
        },
      ],
    },
    {
      part: "DatePickerTrigger",
      props: [
        {
          name: "placeholder",
          type: "string",
          default: '"Pick a date"',
          description: "未选择日期时显示的文本。",
        },
        {
          name: "format",
          type: "(value: CalendarDate) => string",
          description: "自定义触发器上的日期文本，默认按 locale 输出短日期。",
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
      part: "DatePickerContent",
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
          description: "不传时默认渲染 DatePickerCalendar。",
        },
      ],
    },
    {
      part: "DatePickerCalendar",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；表格、日期按钮和焦点环由组件控制。",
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
    { keys: "Enter / Space", action: "选择当前聚焦日期并关闭弹层" },
    { keys: "Escape", action: "关闭弹层并把焦点还给触发器" },
    { keys: "Tab / Shift+Tab", action: "在弹层内焦点可及元素间移动" },
  ],
  stylingHooks: [
    { name: 'data-slot="popover-trigger" / data-component="date-picker-trigger"', description: "触发按钮，保留 PopoverTrigger 的 data-slot 并带 data-placeholder。" },
    { name: 'data-slot="popover-content" / data-component="date-picker-content"', description: "Popover 弹出层，保留 PopoverContent 的 data-slot。" },
    { name: 'data-slot="date-picker-calendar"', description: "日历容器。" },
    { name: 'data-slot="date-picker-title"', description: "月份和年份标题，带 aria-live=\"polite\"。" },
    { name: 'data-slot="date-picker-day"', description: "日期按钮；带 data-date、data-selected、data-today、data-outside-month。" },
    { name: "aria-selected", description: "位于日期单元格 role=\"gridcell\" 上。" },
  ],
  classNameContract: [
    {
      part: "DatePicker",
      accepts: "无 DOM 输出；布局写在触发器或外层容器上",
      guidance: "它是上下文和 Popover 根节点。",
    },
    {
      part: "DatePickerTrigger",
      accepts: "width, margin, layout",
      guidance: "默认 w-full h-8；不要覆盖颜色、圆角、边框和焦点环。",
    },
    {
      part: "DatePickerContent",
      accepts: "layout, width, padding",
      guidance: "默认 w-auto p-3。",
    },
    {
      part: "DatePickerCalendar",
      accepts: "margin, layout",
      guidance: "宽度由 7 列 32px 日期按钮决定。",
    },
  ],
  accessibility: [
    "日历使用 role=\"grid\" 和带 aria-label 的完整日期按钮；表格标题用 abbr 提供星期全称。",
    "同月只有一个日期按钮 tabIndex=0，其余为 -1，方向键移动焦点并同步月份。",
    "选中的日期单元格带 aria-selected=\"true\"；选中状态同时通过 data-selected 暴露。",
    "弹层由 Popover 管理，打开时焦点直接进入当前 roving 焦点所在的日期单元格，关闭后回到触发器；按 Escape 关闭。",
    "放在 DirectionProvider direction=\"rtl\" 中时，左右方向键按 RTL 布局交换。",
    "触发器本身是可访问按钮，显示当前格式化日期或 placeholder；页面上的可见 label 可通过 aria-labelledby 关联。",
  ],
  gotchas: [
    "value 必须是 @internationalized/date 的 CalendarDate，字符串请先用 parseDate 解析；它不包含时间信息。",
    "DatePickerCalendar 在弹层打开时挂载，关闭后重新打开会回到已选日期或今天所在的月份。",
    "minValue/maxValue 会约束键盘焦点；如果整月都在范围之外，上/下月按钮会禁用。",
    "触发器文本按 UTC 字段格式化以避免时区跨日偏移，不要直接把 CalendarDate 转成本地 Date 再格式化。",
    "className 只接受布局类；不要通过覆盖 Tailwind 类来改变日期选中色，使用 data-selected 等钩子在主题外扩展。",
  ],
  patterns: [
    {
      title: "Minimum and maximum dates",
      description: "限定可选范围，例如只允许选择当月 5 日到 25 日。",
      render: <DatePickerConstraintsDemo />,
      code: `<DatePicker
  defaultValue={parseDate("2026-03-15")}
  minValue={parseDate("2026-03-05")}
  maxValue={parseDate("2026-03-25")}
>
  <DatePickerTrigger placeholder="Choose a date" />
  <DatePickerContent />
</DatePicker>`,
    },
    {
      title: "Formatted trigger",
      description: "用 format 把日期显示成应用自己的格式。",
      code: `<DatePickerTrigger
  format={(date) => date.toString()}
/>`,
    },
    {
      title: "Non-button trigger",
      description: "导航样式触发器等非 button 元素需要 nativeButton={false}。",
      render: <DatePickerRenderTriggerDemo />,
      code: `<DatePickerTrigger
  render={<a href="#date" />}
  nativeButton={false}
/>`,
    },
  ],
})
