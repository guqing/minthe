import { TrialBarDefaultDemo } from "@/components/examples/trial-bar/default"
import { TrialBarCustomDemo } from "@/components/examples/trial-bar/custom"
import { TrialBarControlledDemo } from "@/components/examples/trial-bar/controlled"
import { TrialBarInPageHeaderDemo } from "@/components/examples/trial-bar/in-page-header"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "trial-bar",
  title: "Trial bar",
  description:
    "顶部的可关闭试用提示条，左侧图标，中间说明，右侧提供 Explore plans 和 Dismiss 两个动作，默认使用语义 token 适配明暗主题。",
  group: "Blocks",
  examples: [
    {
      id: "default",
      title: "Dismissible trial strip",
      description:
        "点击 Dismiss 后组件隐藏并触发 onVisibleChange；通过 visible 恢复显示，画布同时记录 Explore plans 和关闭动作。",
      render: <TrialBarDefaultDemo />,
      code: exampleSources["trial-bar/default"],
    },
    {
      id: "custom",
      title: "Custom copy",
      description:
        "message、actionLabel、dismissLabel、icon 和 ariaLabel 都可以替换，适合不同试用状态；关闭后显示恢复入口。",
      render: <TrialBarCustomDemo />,
      code: exampleSources["trial-bar/custom"],
    },
    {
      id: "controlled",
      title: "Controlled visibility",
      description:
        "传 visible 并监听 onVisibleChange 完全接管显示状态；外部按钮也能切换显示，事件流同步到状态文案。",
      render: <TrialBarControlledDemo />,
      code: exampleSources["trial-bar/controlled"],
    },
  ],
  anatomy: `<TrialBar
  message="You're on a trial. Explore plans to keep publishing."
  actionLabel="Explore plans"
  dismissLabel="Dismiss"
  icon={<Sparkles />}
  onExplorePlans={openPlans}
  onDismiss={dismissTrial}
/>`,
  props: [
    {
      part: "TrialBar",
      props: [
        {
          name: "message",
          type: "ReactNode",
          default:
            '"You\'re on a trial. Explore plans to keep publishing."',
          description: "提示正文。",
        },
        {
          name: "actionLabel / dismissLabel",
          type: "string",
          default: '"Explore plans" / "Dismiss"',
          description: "两个按钮的文案。",
        },
        {
          name: "onExplorePlans / onDismiss",
          type: "() => void",
          description: "点击主操作或关闭按钮时触发。",
        },
        {
          name: "visible / defaultVisible / onVisibleChange",
          type: "boolean / boolean / (visible: boolean) => void",
          description:
            "受控或非受控的显示状态；关闭后组件返回 null。",
        },
        {
          name: "icon / ariaLabel",
          type: "ReactNode / string",
          default: "Sparkles / \"Trial\"",
          description: "替换默认图标和 region 的可访问名称。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 width、margin、position。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在 Explore plans 和 Dismiss 之间移动焦点" },
    { keys: "Enter / Space", action: "触发对应按钮" },
  ],
  stylingHooks: [
    {
      name: 'data-slot="trial-bar"',
      description: "根元素，bg-card 加底部分隔线。",
    },
    { name: 'data-component="trial-bar"', description: "块级选择器。" },
    { name: "role=\"region\"", description: "带 aria-label 的提示区域。" },
  ],
  classNameContract: [
    {
      part: "TrialBar",
      accepts: "width, margin, position",
      guidance:
        "只改布局和外框位置；背景、边框、内边距和按钮样式由组件决定。",
    },
  ],
  accessibility: [
    "外框使用 role=\"region\" 和可配置 aria-label，方便读屏识别试用提示。",
    "Explore plans 和 Dismiss 都是带可见文字的 Button，不需要额外 aria-label。",
    "图标设置 aria-hidden，避免重复朗读。",
  ],
  gotchas: [
    "受控传 visible 时必须在 onVisibleChange 里写回 visible，否则点击 Dismiss 不会隐藏；非受控模式组件会自行隐藏。",
    "提示条自身只有 min-h-10，不设置固定高度；内容变长时会自然换行增高。",
    "放在 EditorShell 里时会自动显示在顶栏上方；不需要时用 showTrialBar={false} 或 trialBar={false} 关闭。",
  ],
  patterns: [
    {
      title: "Trial bar in page header",
      description:
        "试用条停靠在页面头部上方并把内容下推；关闭后在顶栏提供恢复入口，不遮挡工具栏。",
      render: <TrialBarInPageHeaderDemo />,
      code: exampleSources["trial-bar/in-page-header"],
    },
  ],
})
