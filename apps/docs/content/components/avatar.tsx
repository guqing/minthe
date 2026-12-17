import { AvatarDefaultDemo } from "@/components/examples/avatar/default"
import { AvatarSizesDemo } from "@/components/examples/avatar/sizes"
import { AvatarFallbackDemo } from "@/components/examples/avatar/fallback"
import { AvatarGroupDemo } from "@/components/examples/avatar/group"
import { AvatarMemberStackDemo } from "@/components/examples/avatar/member-stack"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "avatar",
  title: "Avatar",
  description:
    "基于 Base UI Avatar 的方形头像，提供 16–48px 五档尺寸、图片加载、字母或图标兜底、加载 shimmer 和 AvatarGroup 叠放。",
  group: "Components",
  examples: [
    {
      id: "default",
      title: "Default avatar",
      description:
        "传入图片和姓名兜底；图片加载完成后显示头像，失败或未加载时显示首字母。",
      render: <AvatarDefaultDemo />,
      code: exampleSources["avatar/default"],
    },
    {
      id: "sizes",
      title: "Sizes",
      description:
        "Minthe 的头像始终是方形，五档尺寸分别是 16、24、32、40、48px。",
      render: <AvatarSizesDemo />,
      code: exampleSources["avatar/sizes"],
    },
    {
      id: "fallback",
      title: "Fallback states",
      description:
        "传入 name 时 AvatarFallback 自动生成首字母，也可以放图标。演示按钮在有图和无图之间切换，展示兜底状态。",
      render: <AvatarFallbackDemo />,
      code: exampleSources["avatar/fallback"],
    },
    {
      id: "group",
      title: "Avatar group",
      description:
        "AvatarGroup 横向叠放并给头像加背景色描边，用来表示成员列表；末尾可放一个 +N 的兜底头像。",
      render: <AvatarGroupDemo />,
      code: exampleSources["avatar/group"],
    },
  ],
  anatomy: `<Avatar size="lg">
  <AvatarImage src="/ada.png" alt="Ada Lovelace" />
  <AvatarFallback name="Ada Lovelace" />
</Avatar>`,
  props: [
    {
      part: "Avatar",
      props: [
        {
          name: "size",
          type: '"xs" | "sm" | "md" | "lg" | "xl"',
          default: '"md"',
          description: "16 / 24 / 32 / 40 / 48px 五档方形尺寸。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "透传 Base UI Root 的 render；不是 button 时无需 nativeButton。",
        },
      ],
    },
    {
      part: "AvatarImage",
      props: [
        {
          name: "src / alt",
          type: "string",
          description: "图片地址和替代文本。",
        },
        {
          name: "keepMounted",
          type: "boolean",
          default: "false",
          description: "保留 img 原地加载，支持 loading=\"lazy\" 和 next/image。",
        },
        {
          name: "onLoadingStatusChange",
          type: "(status) => void",
          description: "加载状态变化回调：idle / loading / loaded / error。",
        },
      ],
    },
    {
      part: "AvatarFallback",
      props: [
        {
          name: "name",
          type: "string",
          description: "未传 children 时按姓名生成大写首字母（单字取前两个字符）。",
        },
        {
          name: "delay",
          type: "number",
          default: "0",
          description: "Base UI Fallback 的延迟显示毫秒数。",
        },
      ],
    },
    {
      part: "AvatarGroup",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Avatar 列表，自动负间距叠放并加 ring-background。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "头像本身不可聚焦；外层链接或按钮负责键盘焦点" },
  ],
  stylingHooks: [
    { name: 'data-slot="avatar"', description: "方形根元素，带 group/avatar。" },
    { name: 'data-size="md"', description: "当前尺寸档位。" },
    { name: 'data-loading', description: "有图片且仍在加载时为存在态。" },
    { name: "data-image-status", description: "idle / loading / loaded / error。" },
    { name: 'data-slot="avatar-shimmer"', description: "加载时的脉冲遮罩。" },
    { name: 'data-slot="avatar-fallback"', description: "兜底内容容器。" },
    { name: 'data-slot="avatar-group"', description: "叠放容器。" },
  ],
  classNameContract: [
    {
      part: "Avatar",
      accepts: "margin, position, align-self",
      guidance: "只改放置。尺寸必须用 size，圆角和背景由组件决定。",
    },
    {
      part: "AvatarGroup",
      accepts: "margin, placement",
      guidance: "间距由组件统一控制，不要手动给头像加负 margin。",
    },
  ],
  accessibility: [
    "AvatarImage 必须提供有意义的 alt；装饰性头像可在外层 aria-hidden 或使用图标兜底。",
    "Base UI 在图片未加载完成时会给 img 加 aria-hidden，由 fallback 承担可访问名称，避免重复朗读。",
    "AvatarGroup 建议提供 aria-label 或作为列表项的一部分，让读屏器知道这组头像代表什么。",
    "字母兜底只展示首字母，重要身份信息请在头像旁写出完整姓名。",
  ],
  gotchas: [
    "头像固定为方形圆角，不支持圆形；需要圆形请避免使用 Avatar 或自行组合。",
    "shimmer 只在挂载了 AvatarImage 且状态为 idle / loading 时出现；没有图片时直接显示 fallback。",
    "默认模式会预加载图片后才渲染 img；使用 next/image 或懒加载时传 keepMounted，并在图片加载完成后由组件隐藏 fallback。",
    "Fallback 的 name 只做简单首字母提取，不处理复杂姓名规则；需要特殊格式时直接传 children。",
  ],
  patterns: [
    {
      title: "Member stack",
      description:
        "在成员列表末尾放一个明确数量的 +N 兜底头像，避免无限增长；小尺寸头像同样通过 size 控制。",
      render: <AvatarMemberStackDemo />,
      code: exampleSources["avatar/member-stack"],
    },
  ],
})
