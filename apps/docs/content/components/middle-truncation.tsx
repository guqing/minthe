import { MiddleTruncationDefaultDemo } from "@/components/examples/middle-truncation/default"
import { MiddleTruncationEllipsisDemo } from "@/components/examples/middle-truncation/ellipsis"
import { MiddleTruncationListDemo } from "@/components/examples/middle-truncation/list"
import { MiddleTruncationIdentifierDemo } from "@/components/examples/middle-truncation/identifier-display"
import { MiddleTruncationDenseKeyListDemo } from "@/components/examples/middle-truncation/dense-key-list"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "middle-truncation",
  title: "Middle truncation",
  description:
    "单行中间截断文本：保留开头和结尾的可见字符，中间用省略号替换；悬停 title 显示完整值。",
  group: "Components",
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "按字符数截断：start 和 end 分别保留开头和结尾的字符，超出阈值时插入省略号。",
      render: <MiddleTruncationDefaultDemo />,
      code: exampleSources["middle-truncation/default"],
    },
    {
      id: "ellipsis",
      title: "Custom ellipsis",
      description:
        "ellipsis 可替换省略号文本；长度未超过 start + end + ellipsis 时保持原样。",
      render: <MiddleTruncationEllipsisDemo />,
      code: exampleSources["middle-truncation/ellipsis"],
    },
    {
      id: "list",
      title: "Key list",
      description:
        "长 API key 和路径放在 mono 容器中，只截断字符串本身，字体和颜色继承父元素。",
      render: <MiddleTruncationListDemo />,
      code: exampleSources["middle-truncation/list"],
    },
  ],
  anatomy: `<MiddleTruncation
  value="sk_sample_51H8xQ2eZvKYlo2C9p4nR7tW3yB6vM1q"
  start={8}
  end={8}
  ellipsis="…"
/>`,
  props: [
    {
      part: "MiddleTruncation",
      props: [
        {
          name: "value",
          type: "string",
          description: "必填。要显示的完整字符串。",
        },
        {
          name: "start",
          type: "number",
          default: "8",
          description: "开头保留的字符数；负数按 0 处理，正小数向下取整。",
        },
        {
          name: "end",
          type: "number",
          default: "8",
          description: "结尾保留的字符数；负数按 0 处理，正小数向下取整。",
        },
        {
          name: "ellipsis",
          type: "string",
          default: '"…"',
          description: "替换中间部分的省略号文本。",
        },
        {
          name: "title",
          type: "string",
          description: "悬停提示；未传时在截断状态下自动使用完整 value。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；字体、颜色继承父元素。",
        },
      ],
    },
  ],
  keys: [
    { keys: "—", action: "文本本身不可聚焦，也不拦截键盘操作" },
    { keys: "Tab", action: "只跳过或进入外层包裹的可交互元素" },
  ],
  stylingHooks: [
    { name: 'data-slot="middle-truncation"', description: "span 根元素。" },
    { name: "data-truncated", description: "发生截断时存在。" },
    { name: "whitespace-nowrap", description: "强制单行显示。" },
    { name: "title", description: "截断时提供完整值悬停提示。" },
  ],
  classNameContract: [
    {
      part: "MiddleTruncation",
      accepts: "width, max-w-*, margin, placement, align-*",
      guidance:
        "只改布局和宽度。字号、字体和颜色继承父元素；不要用 className 改 white-space 或 text-overflow。",
    },
  ],
  accessibility: [
    "组件渲染的是截断后的可见文本；屏幕阅读器默认读到的也是截断文本，需要完整值时可给外层提供 aria-label 或配合复制按钮。",
    "title 提供鼠标悬停提示，但不是唯一的无障碍手段；关键标识符应同时提供完整值或可复制入口。",
    "截断阈值按字符数计算，不依赖屏幕宽度；不同用户看到的保留字符数一致。",
  ],
  gotchas: [
    "只有 value.length > start + end + ellipsis.length 时才截断；刚好等于阈值时保持原样。",
    "这是字符数截断，不做像素测量；容器很窄时仍可能被父级 overflow 或 CSS 再次裁切。",
    "title 只在截断时自动补全；传入自定义 title 会始终使用你的值。",
    "start 或 end 为 0 时对应一侧不保留；两者都为 0 时只剩省略号。",
  ],
  patterns: [
    {
      title: "Identifier display",
      description: "API key、令牌和长路径适合中间截断；保留前后缀便于用户辨认。",
      render: <MiddleTruncationIdentifierDemo />,
      code: exampleSources["middle-truncation/identifier-display"],
    },
    {
      title: "Dense key list",
      description: "列表里每行保持单行，父容器负责 min-w-0 和字体样式。",
      render: <MiddleTruncationDenseKeyListDemo />,
      code: exampleSources["middle-truncation/dense-key-list"],
    },
  ],
})
