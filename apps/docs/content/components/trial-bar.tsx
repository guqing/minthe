import {
  TrialBarCustomDemo,
  TrialBarDemo,
} from "@/components/examples/trial-bar-demos"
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
      description: "点击 Dismiss 后组件自行隐藏，并同时触发 onDismiss；可以恢复显示或受控管理 visible。",
      render: <TrialBarDemo />,
      code: `<TrialBar
  onExplorePlans={openPlans}
  onDismiss={dismissTrial}
/>`,
    },
    {
      id: "custom",
      title: "Custom copy",
      description: "message、actionLabel 和 dismissLabel 都可以替换，适合不同试用状态。",
      render: <TrialBarCustomDemo />,
      code: `<TrialBar
  message="Your trial ends in 3 days. Compare plans to keep your docs online."
  actionLabel="Compare plans"
  dismissLabel="Not now"
/>`,
    },
  ],
  anatomy: `<TrialBar
  message="You're on a trial. Explore plans to keep publishing."
  actionLabel="Explore plans"
  dismissLabel="Dismiss"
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
          description: "提示正文。",
        },
        {
          name: "actionLabel / dismissLabel",
          type: "string",
          description: "两个按钮的文案，默认 Explore plans / Dismiss。",
        },
        {
          name: "onExplorePlans / onDismiss",
          type: "() => void",
          description: "点击主操作或关闭按钮时触发。",
        },
        {
          name: "visible / defaultVisible / onVisibleChange",
          type: "boolean / boolean / (visible: boolean) => void",
          description: "受控或非受控的显示状态；关闭后组件返回 null。",
        },
        {
          name: "icon / ariaLabel",
          type: "ReactNode / string",
          description: "替换默认 Sparkles 图标和 region 的可访问名称。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在 Explore plans 和 Dismiss 之间移动焦点" },
    { keys: "Enter / Space", action: "触发对应按钮" },
  ],
  stylingHooks: [
    { name: 'data-slot="trial-bar"', description: "根元素，bg-card 加底部分隔线。" },
    { name: 'data-component="trial-bar"', description: "块级选择器。" },
    { name: "role=\"region\"", description: "带 aria-label 的提示区域。" },
  ],
  classNameContract: [
    {
      part: "TrialBar",
      accepts: "width, margin, position, border, radius",
      guidance: "只改布局和外框；背景、边框、内边距和按钮样式由组件决定。",
    },
  ],
  accessibility: [
    "外框使用 role=\"region\" 和可配置 aria-label，方便读屏识别试用提示。",
    "Explore plans 和 Dismiss 都是带可见文字的 Button，不需要额外 aria-label。",
    "图标设置 aria-hidden，避免重复朗读。",
  ],
  gotchas: [
    "默认在点击 Dismiss 后自行隐藏；如果同时受控传了 visible，请通过 onVisibleChange 更新 visible，否则不会关闭。",
    "提示条自身只有 min-h-10，不设置固定高度；内容变长时会自然换行增高。",
    "放在 EditorShell 里时会自动显示在顶栏上方；不需要时用 showTrialBar={false} 或 trialBar={false} 关闭。",
  ],
  patterns: [
    {
      title: "Restore after dismiss",
      description: "需要可恢复时把 visible 交给外部状态管理，关闭后提供恢复入口。",
      code: `const [visible, setVisible] = useState(true)

{visible ? (
  <TrialBar
    visible={visible}
    onVisibleChange={setVisible}
    onExplorePlans={openPlans}
  />
) : (
  <Button variant="secondary" size="small" onClick={() => setVisible(true)}>
    Restore
  </Button>
)}`,
    },
  ],
})
