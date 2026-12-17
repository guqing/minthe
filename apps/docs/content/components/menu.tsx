import { MenuCheckableDemo, MenuDemo } from "@/components/examples/menu-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "menu",
  title: "Menu",
  description:
    "下拉动作菜单，基于 Base UI Menu，支持分组、分隔线、复选/单选菜单项、链接项和子菜单。",
  group: "Overlays",
  examples: [
    {
      id: "basic",
      title: "Actions",
      description:
        "MenuTrigger 用 render 换成 Button，菜单内容通过 MenuContent 渲染到 Portal。",
      render: <MenuDemo />,
      code: `<Menu>
  <MenuTrigger render={<Button variant="secondary" size="base" />}>
    Actions
  </MenuTrigger>
  <MenuContent>
    <MenuGroup>
      <MenuLabel>Page</MenuLabel>
      <MenuItem>Duplicate</MenuItem>
      <MenuItem>Rename</MenuItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuItem>Move to trash</MenuItem>
  </MenuContent>
</Menu>`,
    },
    {
      id: "checkable",
      title: "Checkbox and radio items",
      description:
        "复选项用 MenuCheckboxItem，互斥选项放进 MenuRadioGroup + MenuRadioItem。",
      render: <MenuCheckableDemo />,
      code: `<MenuContent>
  <MenuCheckboxItem defaultChecked>Show grid</MenuCheckboxItem>
  <MenuCheckboxItem>Show sidebar</MenuCheckboxItem>
  <MenuSeparator />
  <MenuRadioGroup defaultValue="comfortable">
    <MenuLabel>Density</MenuLabel>
    <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
    <MenuRadioItem value="compact">Compact</MenuRadioItem>
  </MenuRadioGroup>
</MenuContent>`,
    },
  ],
  anatomy: `<Menu>
  <MenuTrigger render={<Button variant="secondary" size="base" />}>
    Actions
  </MenuTrigger>
  <MenuContent>
    <MenuGroup>
      <MenuLabel>Page</MenuLabel>
      <MenuItem>Duplicate</MenuItem>
      <MenuLinkItem href="/settings">Settings</MenuLinkItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuCheckboxItem defaultChecked>Show grid</MenuCheckboxItem>
    <MenuRadioGroup defaultValue="comfortable">
      <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
      <MenuRadioItem value="compact">Compact</MenuRadioItem>
    </MenuRadioGroup>
    <MenuSubmenu>
      <MenuSubmenuTrigger>More</MenuSubmenuTrigger>
      <MenuContent>
        <MenuItem>Archive</MenuItem>
      </MenuContent>
    </MenuSubmenu>
  </MenuContent>
</Menu>`,
  props: [
    {
      part: "Menu",
      props: [
        {
          name: "open / defaultOpen",
          type: "boolean",
          description: "受控或非受控的菜单开关。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "菜单开关回调，保留 reason 和 event。",
        },
        {
          name: "modal",
          type: "boolean",
          default: "true",
          description: "打开时是否锁定页面滚动和外部交互。",
        },
        {
          name: "orientation",
          type: '"vertical" | "horizontal"',
          default: '"vertical"',
          description: "决定方向键导航方向。",
        },
      ],
    },
    {
      part: "MenuTrigger",
      props: [
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "替换触发元素；不是 <button> 时加 nativeButton={false}。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用触发器。",
        },
        {
          name: "openOnHover",
          type: "boolean",
          default: "false",
          description: "悬停时打开，可配合 delay / closeDelay。",
        },
      ],
    },
    {
      part: "MenuContent",
      props: [
        {
          name: "side / align",
          type: '"top" | "bottom" ... / "start" | "center" | "end"',
          default: '"bottom" / "start"',
          description: "弹层定位。",
        },
        {
          name: "sideOffset / alignOffset",
          type: "number",
          default: "4 / 0",
          description: "弹层偏移量。",
        },
        {
          name: "finalFocus",
          type: "boolean | RefObject | function",
          description: "关闭菜单后的焦点落点。",
        },
      ],
    },
    {
      part: "MenuItem / MenuLinkItem",
      props: [
        {
          name: "onClick",
          type: "(event) => void",
          description: "点击菜单项的回调；MenuItem 默认点击后关闭菜单。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用该菜单项。",
        },
        {
          name: "closeOnClick",
          type: "boolean",
          default: "true（MenuItem）/ false（MenuLinkItem）",
          description: "点击后是否关闭菜单。",
        },
        {
          name: "href",
          type: "string",
          description: "仅 MenuLinkItem：导航地址。",
        },
      ],
    },
    {
      part: "MenuCheckboxItem / MenuRadioGroup / MenuRadioItem",
      props: [
        {
          name: "checked / defaultChecked",
          type: "boolean",
          description: "MenuCheckboxItem 的勾选状态。",
        },
        {
          name: "onCheckedChange",
          type: "(checked, eventDetails) => void",
          description: "复选项变化回调。",
        },
        {
          name: "value / defaultValue",
          type: "any",
          description: "MenuRadioGroup 的受控或非受控值。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "单选组变化回调。",
        },
      ],
    },
    {
      part: "MenuGroup / MenuLabel / MenuSeparator / MenuSubmenu / MenuSubmenuTrigger",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；排版、颜色和图标由组件决定。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Enter / Space / ArrowDown", action: "打开菜单" },
    { keys: "ArrowDown / ArrowUp", action: "在菜单项间移动" },
    { keys: "Home / End", action: "跳到首项 / 末项" },
    { keys: "ArrowRight", action: "打开子菜单" },
    { keys: "ArrowLeft", action: "关闭子菜单" },
    { keys: "Enter / Space", action: "激活菜单项" },
    { keys: "Escape", action: "关闭菜单并把焦点还给触发器" },
  ],
  stylingHooks: [
    { name: 'data-slot="menu-trigger"', description: "触发元素。" },
    { name: 'data-slot="menu-content"', description: "菜单弹层。" },
    { name: 'data-slot="menu-item"', description: "普通菜单项。" },
    { name: 'data-slot="menu-checkbox-item"', description: "复选菜单项。" },
    { name: 'data-slot="menu-radio-item"', description: "单选菜单项。" },
    { name: "data-highlighted", description: "键盘或指针高亮的菜单项。" },
    { name: "data-disabled", description: "禁用态。" },
    { name: "data-open / data-closed", description: "弹层开关动画状态。" },
  ],
  classNameContract: [
    {
      part: "MenuTrigger",
      accepts: "width, margin, grid placement",
      guidance: "通常 render 成 Button；不要在触发器上写颜色和圆角。",
    },
    {
      part: "MenuContent",
      accepts: "min-width, max-height, margin, position, z-index",
      guidance: "宽度和最大高度可按内容调整；背景、阴影和圆角由组件决定。",
    },
    {
      part: "MenuItem / MenuCheckboxItem / MenuRadioItem / MenuLabel / MenuSeparator",
      accepts: "margin, grid, scroll-mt-*",
      guidance: "不要改颜色、圆角、字号或字重。",
    },
  ],
  accessibility: [
    "MenuTrigger 需要可访问名称；用 render 组合 Button 时会继承按钮文本。",
    "菜单容器 role=\"menu\"，普通项 role=\"menuitem\"，复选项和单选项分别暴露 menuitemcheckbox / menuitemradio。",
    "打开时焦点移入菜单，方向键导航由 Base UI 维护；Escape 关闭并归还焦点。",
    "MenuLabel 必须放在 MenuGroup 或 MenuRadioGroup 内，Base UI 会生成对应的 aria-labelledby。",
  ],
  gotchas: [
    "MenuLabel 不能直接放在 MenuContent 下，必须包在 MenuGroup 或 MenuRadioGroup 里，否则会抛出 MenuGroupContext is missing。",
    "MenuLinkItem 默认 closeOnClick=false；需要点击后关闭时显式传 closeOnClick。",
    "菜单项点击默认关闭菜单；需要保持打开时传 closeOnClick={false}。",
    "render 换成非 <button> 时加 nativeButton={false}。",
  ],
  patterns: [
    {
      title: "行内操作菜单",
      description: "复制、重命名等操作放在菜单里，破坏性操作单独分组并配分隔线。",
      code: `<Menu>
  <MenuTrigger render={<Button variant="ghost" size="small" shape="square" aria-label="More actions" />}>
    <MoreHorizontal />
  </MenuTrigger>
  <MenuContent>
    <MenuItem>Duplicate</MenuItem>
    <MenuItem>Rename</MenuItem>
    <MenuSeparator />
    <MenuItem>Move to trash</MenuItem>
  </MenuContent>
</Menu>`,
    },
  ],
})
