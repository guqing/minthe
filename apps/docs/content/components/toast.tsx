import { ToastActionDemo, ToastDemo } from "@/components/examples/toast-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "toast",
  title: "Toast",
  description:
    "基于 Base UI Toast 的通知栈：在应用根部挂载一次 ToastProvider 和 Toaster，再用 toast API 或 useToastManager 发出消息。",
  group: "Overlays",
  examples: [
    {
      id: "basic",
      title: "Basic toast",
      description:
        "使用全局 toast.add 发出通知；点击按钮查看默认、success 和 error 三种样式。",
      render: <ToastDemo />,
      code: `import { Toaster, ToastProvider, toast } from "@minthe/ui/toast"
import { Button } from "@minthe/ui/button"

<ToastProvider>
  <Toaster />
  <Button
    variant="primary"
    size="base"
    onClick={() =>
      toast.add({
        title: "Published",
        description: "Your changes are live.",
      })
    }
  >
    Publish
  </Button>
</ToastProvider>`,
    },
    {
      id: "action",
      title: "Action toast",
      description:
        "需要按钮操作时在 add 的 actionProps 里传 children 和 onClick；用独立 manager 可以让每个演示互不影响。",
      render: <ToastActionDemo />,
      code: `const manager = React.useMemo(() => createToastManager(), [])

<ToastProvider toastManager={manager}>
  <Toaster />
  <Button
    variant="secondary"
    size="base"
    onClick={() =>
      manager.add({
        title: "Page deleted",
        description: "The page was moved to trash.",
        actionProps: {
          children: "Undo",
          onClick: () => manager.add({ title: "Restored" }),
        },
      })
    }
  >
    Delete page
  </Button>
</ToastProvider>`,
    },
    {
      id: "priority",
      title: "Urgent update",
      description:
        "priority=\"high\" 会使用更紧急的播报语义；关键消息可以同时设置 timeout={0} 让用户手动关闭。",
      code: `toast.add({
  title: "Session expired",
  description: "Sign in again to keep editing.",
  priority: "high",
  timeout: 0,
})`,
    },
  ],
  anatomy: `<ToastProvider>
  <Toaster />
  <Button onClick={() => toast.add({ title: "Saved", description: "Draft saved." })}>
    Save
  </Button>
</ToastProvider>

// 自定义渲染时也可以直接用扁平 parts：
<ToastPortal>
  <ToastViewport>
    <Toast toast={toastObject}>
      <ToastContent>
        <ToastTitle />
        <ToastDescription />
        <ToastAction />
        <ToastClose />
      </ToastContent>
    </Toast>
  </ToastViewport>
</ToastPortal>`,
  props: [
    {
      part: "ToastProvider",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "应用内容和 Toaster；整个应用只挂载一次。",
        },
        {
          name: "timeout",
          type: "number",
          default: "5000",
          description: "默认自动关闭毫秒数；0 表示不自动关闭。",
        },
        {
          name: "limit",
          type: "number",
          default: "3",
          description: "同时展示的最大数量，超出时旧 toast 标记为 limited。",
        },
        {
          name: "toastManager",
          type: "ToastManager",
          description:
            "自定义 manager；默认使用全局 manager，使 toast API 可用。",
        },
      ],
    },
    {
      part: "Toaster",
      props: [
        {
          name: "className",
          type: "string",
          description: "只用于 viewport 的定位和宽度布局类。",
        },
        {
          name: "swipeDirection",
          type: '"up" | "down" | "left" | "right" | 数组',
          default: '["down", "right"]',
          description: "允许滑动关闭的方向。",
        },
      ],
    },
    {
      part: "Toast",
      props: [
        {
          name: "toast",
          type: "ToastObject",
          description: "Base UI 提供的 toast 对象，通常来自 useToastManager。",
        },
        {
          name: "swipeDirection",
          type: '"up" | "down" | "left" | "right" | 数组',
          description: "单个 toast 的滑动关闭方向。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "换元素时使用；不是 button 时配合 nativeButton={false}。",
        },
      ],
    },
    {
      part: "ToastContent / ToastTitle / ToastDescription",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；视觉由组件内部 token 样式决定。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "换元素；非按钮元素不需要 nativeButton。",
        },
      ],
    },
    {
      part: "ToastAction / ToastClose",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "换元素；不是原生 button 时加 nativeButton={false}。",
        },
        {
          name: "nativeButton",
          type: "boolean",
          default: "true",
          description: "render 不是 button 时设为 false。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用操作或关闭按钮。",
        },
        {
          name: "aria-label",
          type: "string",
          default: '"Close notification"（ToastClose）',
          description: "图标按钮的可访问名称。",
        },
      ],
    },
    {
      part: "toast / useToastManager / createToastManager",
      props: [
        {
          name: "add",
          type: "(options) => string",
          description:
            "添加 toast，返回 id；options 支持 title、description、type、priority、timeout、actionProps、onClose、onRemove。",
        },
        {
          name: "update",
          type: "(id, options) => void",
          description: "更新已有 toast 的内容或状态。",
        },
        {
          name: "close",
          type: "(id?) => void",
          description: "关闭指定 toast；不传 id 时关闭全部。",
        },
        {
          name: "promise",
          type: "(promise, { loading, success, error }) => Promise",
          description: "按 Promise 状态自动切换 loading、success 和 error。",
        },
      ],
    },
  ],
  keys: [
    { keys: "F6", action: "将焦点移到通知区域" },
    { keys: "Tab / Shift+Tab", action: "在 toast 内的操作和关闭按钮间移动" },
    { keys: "Escape", action: "关闭当前聚焦的 toast" },
    { keys: "Enter / Space", action: "触发 ToastAction 或 ToastClose" },
  ],
  stylingHooks: [
    { name: 'data-slot="toast-viewport"', description: "固定定位的通知容器。" },
    { name: 'data-slot="toast"', description: "单条通知根元素。" },
    { name: 'data-type="success | error | warning | info"', description: "按 toast type 切换边框语义色。" },
    { name: "data-starting-style / data-ending-style", description: "进入和退出过渡状态。" },
    { name: "data-limited", description: "超过 limit 被折叠隐藏的 toast。" },
    { name: "data-swiping / data-swipe-direction", description: "滑动关闭进行中的状态和方向。" },
  ],
  classNameContract: [
    {
      part: "Toaster",
      accepts: "fixed placement, inset, width, z-index, gap",
      guidance: "只调整 viewport 的定位和宽度；toast 卡片视觉由 Toast 决定。",
    },
    {
      part: "Toast",
      accepts: "layout, width, max-width, margin",
      guidance: "背景、圆角、阴影和间距沿用预置 token 样式。",
    },
    {
      part: "ToastContent / ToastTitle / ToastDescription",
      accepts: "flex, gap, grid, min-w-*, truncate",
      guidance: "不要在这里重设字号、颜色或字重。",
    },
  ],
  accessibility: [
    "通知区域由 Base UI 提供 region 语义和 aria-live=\"polite\"；高优先级 toast 使用 更紧急的语义。",
    "ToastTitle 会自动关联到对话框的 aria-labelledby，因此每条 toast 至少提供 title。",
    "ToastClose 在通知未展开且未聚焦时会从辅助技术隐藏；可通过 F6 或点击聚焦 toast 后访问。",
    "自动关闭的 toast 要留出足够时间；需要用户确认的信息用 timeout={0} 或提供 action。",
  ],
  gotchas: [
    "ToastProvider 和 Toaster 只在应用根部挂载一次；重复挂载 Toaster 会重复渲染同一条 toast。",
    "全局 toast API 使用默认 manager；如果给 Provider 传入自定义 toastManager，记得对该 manager 调用 add。",
    "没有 title 的 toast 仍会渲染，但最好同时提供 title 或通过 aria-label 等维护可访问名称。",
    "不要在 toast 里放需要复杂焦点的表单；需要交互时使用 Dialog 或 AlertDialog。",
  ],
  patterns: [
    {
      title: "Undo action",
      description: "删除类操作把撤销按钮放在 actionProps 里，避免额外弹窗。",
      render: <ToastActionDemo />,
      code: `manager.add({
  title: "Page deleted",
  description: "The page was moved to trash.",
  actionProps: {
    children: "Undo",
    onClick: () => restorePage(),
  },
})`,
    },
    {
      title: "Promise feedback",
      description: "长时间任务用 promise 自动展示加载、成功和失败状态。",
      code: `toast.promise(savePage(), {
  loading: { title: "Saving", description: "Uploading changes." },
  success: { title: "Saved", description: "Changes are live." },
  error: { title: "Save failed", description: "Try again." },
})`,
    },
  ],
})
