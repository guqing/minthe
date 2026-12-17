import { DialogDefaultDemo } from "@/components/examples/dialog/default"
import { DialogControlledDemo } from "@/components/examples/dialog/controlled"
import { DialogWithoutCloseButtonDemo } from "@/components/examples/dialog/without-close-button"
import { DialogPublishConfirmationDemo } from "@/components/examples/dialog/publish-confirmation"
import { DialogInviteTeammateDemo } from "@/components/examples/dialog/invite-teammate"
import { DialogPlayground } from "@/components/playgrounds/dialog"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "dialog",
  title: "Dialog",
  group: "Components",
  description:
    "模态对话框：由 Base UI Dialog 驱动，带遮罩、焦点陷阱、Escape 关闭和可访问标题。用于确认、表单和需要打断当前任务的流程。",
  playground: <DialogPlayground />,
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "DialogTrigger 用 render 渲染 Button；DialogContent 自带关闭按钮和遮罩。底部按钮用 DialogClose 关闭并记录结果。",
      render: <DialogDefaultDemo />,
      code: exampleSources["dialog/default"],
    },
    {
      id: "controlled",
      title: "Controlled dialog",
      description:
        "把 open 和 onOpenChange 交给外部状态管理，适合从顶栏或其他按钮触发；关闭后状态和结果同步更新。",
      render: <DialogControlledDemo />,
      code: exampleSources["dialog/controlled"],
    },
    {
      id: "without-close-button",
      title: "Without close button",
      description:
        "不需要右上角关闭按钮时传 showCloseButton={false}，同时保留 DialogTitle 和显式关闭方式。",
      render: <DialogWithoutCloseButtonDemo />,
      code: exampleSources["dialog/without-close-button"],
    },
  ],
  anatomy: `<Dialog>
  <DialogTrigger render={<Button variant="primary" size="base" />}>
    Open dialog
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog title</DialogTitle>
      <DialogDescription>Short supporting text.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button variant="secondary" size="base" />}>
        Cancel
      </DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  props: [
    {
      part: "Dialog",
      props: [
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的打开状态。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "打开状态变化回调，保留 Base UI eventDetails。",
        },
      ],
    },
    {
      part: "DialogTrigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "替换触发元素，通常是 Button；不是原生 button 时传 nativeButton={false}。",
        },
        {
          name: "nativeButton",
          type: "boolean",
          description: "render 的目标不是原生 button 时设为 false。",
        },
      ],
    },
    {
      part: "DialogContent",
      props: [
        {
          name: "showCloseButton",
          type: "boolean",
          default: "true",
          description: "是否在右上角渲染默认关闭按钮；关闭后需要提供显式关闭方式。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "通常包含 DialogHeader、正文内容和 DialogFooter。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 max-w-md 或位置调整。",
        },
      ],
    },
    {
      part: "DialogOverlay / DialogPortal",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description:
            "DialogContent 内部已自动包裹 DialogPortal 和 DialogOverlay；只有需要自定义遮罩或挂载位置时才直接使用这两个 part。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 position、margin。",
        },
      ],
    },
    {
      part: "DialogHeader / DialogFooter",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "头部放标题和说明；底部放关闭或确认按钮。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 margin、gap 或 grid 排列。",
        },
      ],
    },
    {
      part: "DialogTitle / DialogDescription",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "标题为必填；Description 为读屏器提供上下文。",
        },
      ],
    },
    {
      part: "DialogClose",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "渲染按钮或链接来关闭对话框。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "关闭按钮的可见文字或图标。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Escape", action: "关闭对话框并归还焦点" },
    { keys: "Tab / Shift+Tab", action: "在对话框内循环焦点" },
    { keys: "Enter / Space", action: "激活当前按钮" },
  ],
  stylingHooks: [
    { name: 'data-slot="dialog"', description: "Dialog 根。" },
    { name: 'data-slot="dialog-trigger"', description: "触发按钮。" },
    { name: 'data-slot="dialog-content"', description: "弹层容器。" },
    { name: 'data-slot="dialog-overlay"', description: "遮罩层。" },
    { name: 'data-slot="dialog-close"', description: "关闭按钮或操作。" },
    { name: "data-open / data-closed", description: "打开和关闭动画状态。" },
  ],
  classNameContract: [
    {
      part: "DialogContent",
      accepts: "width, max-width, margin, position, grid layout",
      guidance:
        "宽度和位置可以调整；圆角、背景、阴影、内边距和动画由组件决定。",
    },
    {
      part: "DialogHeader / DialogFooter",
      accepts: "margin, gap, flex or grid layout",
      guidance: "只改排列和间距，不要重设按钮的视觉样式。",
    },
  ],
  accessibility: [
    "必须提供 DialogTitle；没有可见标题时传 sr-only 标题。",
    "DialogDescription 关联 aria-describedby，说明关闭后会怎样。",
    "打开时焦点进入弹层，Escape 关闭并把焦点还给触发元素。",
  ],
  gotchas: [
    "DialogTrigger 渲染自定义元素时，非原生按钮需要 nativeButton={false}。",
    "关闭按钮使用 Button ghost + square；不要重复添加第二个关闭按钮。",
    "需要危险操作确认时用 Alert dialog，而不是 Dialog。",
  ],
  patterns: [
    {
      title: "Publish confirmation",
      description: "先说明影响范围，再列出将要发布的变更，主操作放右侧。",
      render: <DialogPublishConfirmationDemo />,
      code: exampleSources["dialog/publish-confirmation"],
    },
    {
      title: "Invite teammate",
      description:
        "表单放进 DialogContent；提交后关闭弹层，并在外部显示最近邀请的邮箱。",
      render: <DialogInviteTeammateDemo />,
      code: exampleSources["dialog/invite-teammate"],
    },
  ],
})
