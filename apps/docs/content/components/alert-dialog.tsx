import {
  AlertDialogDemo,
  AlertDialogStackedDemo,
} from "@/components/examples/alert-dialog-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "alert-dialog",
  title: "Alert dialog",
  description:
    "要求用户明确确认或取消的模态对话框，基于 Base UI Alert Dialog，用于破坏性操作和不可撤销决定。",
  group: "Overlays",
  examples: [
    {
      id: "confirm",
      title: "Destructive confirmation",
      description:
        "确认和取消都用 Button 组合 AlertDialogAction / AlertDialogCancel，两者都会关闭对话框。",
      render: <AlertDialogDemo />,
      code: `<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" size="base" />}>
    Discard draft
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Discard draft?</AlertDialogTitle>
      <AlertDialogDescription>
        You can't undo this action.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel render={<Button variant="secondary" size="base" />}>
        Cancel
      </AlertDialogCancel>
      <AlertDialogAction render={<Button variant="destructive" size="base" />}>
        Discard
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    },
    {
      id: "stacked",
      title: "Stacked footer",
      description: "窄屏可以把按钮纵向排列，主操作放在前面。",
      render: <AlertDialogStackedDemo />,
      code: `<AlertDialogFooter className="flex-col-reverse sm:flex-col-reverse">
  <AlertDialogAction render={<Button variant="primary" size="base" />}>
    Transfer
  </AlertDialogAction>
  <AlertDialogCancel render={<Button variant="secondary" size="base" />}>
    Cancel
  </AlertDialogCancel>
</AlertDialogFooter>`,
    },
  ],
  anatomy: `<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" size="base" />}>
    Discard draft
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Discard draft?</AlertDialogTitle>
      <AlertDialogDescription>You can't undo this action.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel render={<Button variant="secondary" size="base" />}>
        Cancel
      </AlertDialogCancel>
      <AlertDialogAction render={<Button variant="destructive" size="base" />}>
        Discard
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  props: [
    {
      part: "AlertDialog",
      props: [
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的开关状态。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "开关回调，保留 Base UI 的 reason 和 event。",
        },
        {
          name: "disablePointerDismissal",
          type: "boolean",
          default: "false",
          description: "禁止点击外部区域关闭。",
        },
      ],
    },
    {
      part: "AlertDialogTrigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "替换触发元素；不是 <button> 时加 nativeButton={false}。",
        },
      ],
    },
    {
      part: "AlertDialogContent",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受宽度、margin 等布局类；对话框样式由组件决定。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "包含 Header、Footer、Title、Description。",
        },
      ],
    },
    {
      part: "AlertDialogHeader / AlertDialogFooter / AlertDialogTitle / AlertDialogDescription",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；字号、颜色和间距由组件决定。",
        },
      ],
    },
    {
      part: "AlertDialogAction / AlertDialogCancel / AlertDialogClose",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "通常 render 成 Button；点击后关闭对话框。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用关闭动作。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Enter / Space", action: "触发打开按钮" },
    { keys: "Tab / Shift+Tab", action: "在对话框内移动焦点（焦点陷阱）" },
    { keys: "Escape", action: "关闭对话框并把焦点还给触发器" },
  ],
  stylingHooks: [
    { name: 'data-slot="alert-dialog-content"', description: "对话框弹层。" },
    { name: 'data-slot="alert-dialog-overlay"', description: "背景遮罩。" },
    { name: 'data-slot="alert-dialog-title"', description: "标题，自动关联 aria-labelledby。" },
    { name: 'data-slot="alert-dialog-description"', description: "说明，自动关联 aria-describedby。" },
    { name: "data-open / data-closed", description: "打开/关闭动画状态。" },
    { name: 'role="alertdialog"', description: "Base UI 提供的对话框语义。" },
  ],
  classNameContract: [
    {
      part: "AlertDialogContent",
      accepts: "width, max-width, margin, grid placement",
      guidance: "只改尺寸和布局；圆角、背景、阴影和内边距由组件决定。",
    },
    {
      part: "AlertDialogHeader / AlertDialogFooter",
      accepts: "gap, margin, flex-direction, align-items",
      guidance: "Footer 默认在窄屏纵向堆叠，宽屏右对齐。",
    },
    {
      part: "AlertDialogTitle / AlertDialogDescription",
      accepts: "margin, scroll-mt-*",
      guidance: "不要改字号或颜色。",
    },
  ],
  accessibility: [
    "AlertDialogContent 暴露 role=\"alertdialog\"，由 AlertDialogTitle 提供可访问名称，Description 提供描述。",
    "打开时焦点被限制在对话框内；默认按 Escape 关闭，需要强制确认时可用 disablePointerDismissal 等选项限制外部关闭。",
    "触发器和动作按钮用 Button render 组合，保留原生按钮语义和焦点样式。",
    "破坏性操作优先用 destructive Button，并在标题或说明里明确后果。",
  ],
  gotchas: [
    "AlertDialogAction 和 AlertDialogCancel 都是 Base UI 的 Close 包装，不会自动阻止默认行为；需要异步确认时在 onClick 里处理并受控 open。",
    "不要省略 AlertDialogTitle，否则读屏器拿不到对话框名称。",
    "不要在对话框内放 Menu 等会改变 z-index 的弹层，除非确认层级关系。",
    "render 换成非 <button> 时加 nativeButton={false}。",
  ],
  patterns: [
    {
      title: "删除确认",
      description: "标题问句 + 后果说明 + 取消/删除两个动作。",
      render: <AlertDialogDemo />,
      code: `<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" size="base" />}>
    Delete page
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete page?</AlertDialogTitle>
      <AlertDialogDescription>
        This page and its subpages will be permanently removed.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel render={<Button variant="secondary" size="base" />}>
        Cancel
      </AlertDialogCancel>
      <AlertDialogAction render={<Button variant="destructive" size="base" />}>
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    },
  ],
})
