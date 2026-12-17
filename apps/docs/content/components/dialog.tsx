import { DialogDemo } from "@/components/examples/dialog-demo"
import { DialogPlayground } from "@/components/playgrounds/dialog"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "dialog",
  title: "Dialog",
  group: "Overlays",
  description:
    "模态对话框：由 Base UI Dialog 驱动，带遮罩、焦点陷阱、Escape 关闭和可访问标题。用于确认、表单和需要打断当前任务的流程。",
  playground: <DialogPlayground />,
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "DialogTrigger 用 render 渲染 Button；DialogContent 自带关闭按钮和遮罩。",
      render: <DialogDemo />,
      code: `<Dialog>
  <DialogTrigger render={<Button variant="primary" size="base" />}>
    Open dialog
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Publish this page?</DialogTitle>
      <DialogDescription>
        Readers will see the new version as soon as it is published.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button variant="secondary" size="base" />}>
        Cancel
      </DialogClose>
      <DialogClose render={<Button variant="primary" size="base" />}>
        Publish
      </DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    },
    {
      id: "without-close-button",
      title: "Without close button",
      description:
        "需要自定义头部操作时可以关掉默认关闭按钮，但必须保留 DialogTitle 和显式关闭方式。",
      code: `<DialogContent showCloseButton={false}>
  <DialogHeader>
    <DialogTitle>Invite teammate</DialogTitle>
    <DialogDescription>They will receive an email invitation.</DialogDescription>
  </DialogHeader>
</DialogContent>`,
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
          description: "替换触发元素，通常是 Button；不是原生 button 时传 nativeButton={false}。",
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
          description: "右上角是否渲染关闭按钮。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 max-w-md 或 p-0。",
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
    { name: 'data-slot="dialog-content"', description: "弹层容器。" },
    { name: 'data-slot="dialog-overlay"', description: "遮罩层。" },
    { name: "data-open / data-closed", description: "打开和关闭动画状态。" },
  ],
  classNameContract: [
    {
      part: "DialogContent",
      accepts: "max-w-*, width, p-*, gap-*, margin",
      guidance: "圆角、背景、阴影和内边距由组件控制；默认 p-4。",
    },
    {
      part: "DialogFooter",
      accepts: "margin, gap-*, grid layout",
      guidance: "按钮排列方向由组件控制。",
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
      description: "短标题加一句影响说明，主操作放右侧。",
      render: <DialogDemo />,
      code: `<DialogContent>
  <DialogHeader>
    <DialogTitle>Publish this page?</DialogTitle>
    <DialogDescription>Readers will see the new version now.</DialogDescription>
  </DialogHeader>
  <DialogFooter>
    <DialogClose render={<Button variant="secondary" size="base" />}>Cancel</DialogClose>
    <DialogClose render={<Button variant="primary" size="base" />}>Publish</DialogClose>
  </DialogFooter>
</DialogContent>`,
    },
  ],
})
