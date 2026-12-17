import {
  DrawerBottomDemo,
  DrawerDemo,
} from "@/components/examples/drawer-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "drawer",
  title: "Drawer",
  description:
    "从屏幕边缘滑出的面板，基于 Base UI Drawer，支持多种边缘、滑动关闭、标题说明和可选关闭按钮。",
  group: "Overlays",
  examples: [
    {
      id: "side",
      title: "Side sheet",
      description:
        "默认从右侧滑出并向右滑动关闭；DrawerContent 内置遮罩、视口和可选关闭按钮。",
      render: <DrawerDemo />,
      code: `<Drawer>
  <DrawerTrigger render={<Button variant="secondary" size="base" />}>
    Open drawer
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Project settings</DrawerTitle>
      <DrawerDescription>
        Update the project name, domain, and visibility.
      </DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button variant="secondary" size="base" />}>
        Cancel
      </DrawerClose>
      <Button variant="primary" size="base">
        Save changes
      </Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
    },
    {
      id: "bottom",
      title: "Bottom sheet",
      description:
        "side=\"bottom\" 配合 swipeDirection=\"down\" 做底部抽屉。",
      render: <DrawerBottomDemo />,
      code: `<Drawer swipeDirection="down">
  <DrawerTrigger render={<Button variant="secondary" size="base" />}>
    Open bottom sheet
  </DrawerTrigger>
  <DrawerContent side="bottom">
    <DrawerHeader>
      <DrawerTitle>Filter results</DrawerTitle>
      <DrawerDescription>Narrow the list before exporting.</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button variant="secondary" size="base" />}>
        Close
      </DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
    },
  ],
  anatomy: `<Drawer swipeDirection="right">
  <DrawerTrigger render={<Button variant="secondary" size="base" />}>
    Open drawer
  </DrawerTrigger>
  <DrawerContent side="right">
    <DrawerHeader>
      <DrawerTitle>Project settings</DrawerTitle>
      <DrawerDescription>Update the project details.</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button variant="secondary" size="base" />}>
        Close
      </DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
  props: [
    {
      part: "Drawer",
      props: [
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的开关状态。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "开关回调，保留 reason 和 event。",
        },
        {
          name: "swipeDirection",
          type: '"up" | "down" | "left" | "right"',
          default: '"right"',
          description: "滑动手势关闭抽屉的方向，默认与 DrawerContent 的 side=\"right\" 一致。",
        },
        {
          name: "modal",
          type: "boolean | 'trap-focus'",
          default: "true",
          description: "是否锁定页面滚动和外部交互。",
        },
        {
          name: "snapPoints",
          type: "Array<number | string>",
          description: "可选吸附点，用于多段展开的底部抽屉。",
        },
      ],
    },
    {
      part: "DrawerTrigger",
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
      part: "DrawerContent",
      props: [
        {
          name: "side",
          type: '"right" | "left" | "top" | "bottom"',
          default: '"right"',
          description: "抽屉滑入的方向；同时决定尺寸和圆角。",
        },
        {
          name: "showCloseButton",
          type: "boolean",
          default: "true",
          description: "在右上角显示带 aria-label 的关闭按钮。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如宽度或 max-width。",
        },
      ],
    },
    {
      part: "DrawerHeader / DrawerFooter / DrawerTitle / DrawerDescription",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；字号、颜色和间距由组件决定。",
        },
      ],
    },
    {
      part: "DrawerClose",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description: "通常 render 成 Button；点击后关闭抽屉。",
        },
      ],
    },
    {
      part: "DrawerSwipeArea",
      props: [
        {
          name: "swipeDirection",
          type: '"up" | "down" | "left" | "right"',
          description: "覆盖打开抽屉的滑动方向，默认取 Root 的反方向。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用滑动手势区域。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Enter / Space", action: "触发打开按钮" },
    { keys: "Tab / Shift+Tab", action: "在抽屉内移动焦点（焦点陷阱）" },
    { keys: "Escape", action: "关闭抽屉并归还焦点" },
    { keys: "方向滑动", action: "在触摸设备上按 swipeDirection 关闭" },
  ],
  stylingHooks: [
    { name: 'data-slot="drawer-content"', description: "抽屉弹层（Popup）。" },
    { name: 'data-slot="drawer-overlay"', description: "背景遮罩。" },
    { name: 'data-slot="drawer-viewport"', description: "定位视口容器。" },
    { name: 'data-slot="drawer-content-body"', description: "可滚动内容区。" },
    { name: "data-side", description: "当前抽屉方向：right / left / top / bottom。" },
    { name: "data-starting-style / data-ending-style", description: "滑入/滑出动画起点终点。" },
    { name: "data-swiping", description: "手势拖动中。" },
  ],
  classNameContract: [
    {
      part: "DrawerContent",
      accepts: "width, max-width, max-height, margin, grid placement",
      guidance:
        "只改尺寸和布局；圆角、边框、背景、阴影和内边距由 side 和组件决定。",
    },
    {
      part: "DrawerHeader / DrawerFooter",
      accepts: "gap, margin, flex-direction, align-items",
      guidance: "Header 默认预留右上角关闭按钮的右侧空间。",
    },
    {
      part: "DrawerTitle / DrawerDescription",
      accepts: "margin, scroll-mt-*",
      guidance: "不要改字号或颜色。",
    },
  ],
  accessibility: [
    "DrawerContent 暴露 role=\"dialog\"，由 DrawerTitle 提供可访问名称、DrawerDescription 提供描述。",
    "打开时焦点被限制在抽屉内；Escape 关闭并归还焦点到触发器。",
    "showCloseButton 的关闭按钮带有 aria-label=\"Close\"；自定义关闭按钮请保留可访问名称。",
    "滑动关闭是附加手势，键盘和按钮关闭路径必须始终可用。",
  ],
  gotchas: [
    "Drawer 的视觉方向由 DrawerContent 的 side 决定，关闭手势由 Drawer 的 swipeDirection 决定；默认分别是 right 和 right，底部抽屉请两边都设为 down。",
    "默认从右侧滑出并向右滑动关闭；放左侧或底部时请同时设置 side 与 swipeDirection。",
    "抽屉内容过长时由内部 content body 滚动；不要把滚动容器再套在 DrawerContent 外层。",
    "render 换成非 <button> 时加 nativeButton={false}。",
  ],
  patterns: [
    {
      title: "编辑表单抽屉",
      description: "标题和说明放 Header，主次操作放 Footer，取消用 DrawerClose。",
      render: <DrawerDemo />,
      code: `<Drawer>
  <DrawerTrigger render={<Button variant="secondary" size="base" />}>
    Edit project
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Edit project</DrawerTitle>
      <DrawerDescription>Changes apply immediately.</DrawerDescription>
    </DrawerHeader>
    <ProjectForm />
    <DrawerFooter>
      <DrawerClose render={<Button variant="secondary" size="base" />}>
        Cancel
      </DrawerClose>
      <Button variant="primary" size="base">Save</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
    },
  ],
})
