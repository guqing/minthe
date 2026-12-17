import { KbdInlineDemo } from "@/components/examples/kbd/inline"
import { KbdKeysDemo } from "@/components/examples/kbd/keys"
import { KbdShortcutListDemo } from "@/components/examples/kbd/shortcut-list"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "kbd",
  title: "Kbd",
  description:
    "表示单个键盘按键或快捷键组合的静态元素；KbdGroup 负责并排按键的间距和垂直居中对齐。",
  group: "Components",
  examples: [
    {
      id: "keys",
      title: "Keys and combinations",
      description:
        "用 KbdGroup 把修饰键和主键组合在一起；单个按键直接使用 Kbd。",
      render: <KbdKeysDemo />,
      code: exampleSources["kbd/keys"],
    },
    {
      id: "inline",
      title: "Inline shortcut",
      description: "在正文或提示文字中嵌入快捷键，Kbd 保持 20px 高度不撑开行高。",
      render: <KbdInlineDemo />,
      code: exampleSources["kbd/inline"],
    },
  ],
  anatomy: `<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
  props: [
    {
      part: "Kbd",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "键名、符号或平台相关文本。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；字体、边框和背景由组件决定。",
        },
      ],
    },
    {
      part: "KbdGroup",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "一个或多个 Kbd。",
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
      keys: "—",
      action: "Kbd 只展示按键，不进入 Tab 顺序，也没有内置按键处理。",
    },
  ],
  stylingHooks: [
    { name: 'data-slot="kbd"', description: "单个按键。" },
    { name: 'data-slot="kbd-group"', description: "快捷键组合容器。" },
    {
      name: 'in-data-[slot=tooltip-content]',
      description: "放在 TooltipContent 内时自动切换为反色样式。",
    },
  ],
  classNameContract: [
    {
      part: "Kbd",
      accepts: "placement, margin, vertical-align",
      guidance: "只改布局；不要叠字体、字号或边框类。",
    },
    {
      part: "KbdGroup",
      accepts: "placement, margin, gap",
      guidance: "只改布局；内部间距默认 4px。",
    },
  ],
  accessibility: [
    "为快捷键提供可读的文字说明，让用户知道按键会触发什么操作。",
    "按平台写键名（⌘ 或 Ctrl），不要只写符号而省略主键。",
    "Kbd 是静态展示元素，不要把它当成可点击按钮；交互入口用 Button。",
  ],
  gotchas: [
    "Kbd 自带 pointer-events-none，无法点击；需要点击时用 Button 并附 Kbd 提示。",
    "不要把多个按键塞进单个 Kbd 里；用 KbdGroup 拆成独立按键。",
    "Tooltip 内的反色样式依赖 TooltipContent 的 data-slot，单独改背景会破坏对比度。",
  ],
  patterns: [
    {
      title: "Shortcut list",
      description: "在命令面板或帮助列表里把操作名左对齐、快捷键右对齐。",
      render: <KbdShortcutListDemo />,
      code: exampleSources["kbd/shortcut-list"],
    },
  ],
})
