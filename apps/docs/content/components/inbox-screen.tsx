import { InboxEmptyDemo } from "@/components/examples/inbox-screen/empty"
import { InboxPopulatedDemo } from "@/components/examples/inbox-screen/items"
import { InboxListDemo } from "@/components/examples/inbox-screen/list"
import { InboxEmptyStateDemo } from "@/components/examples/inbox-screen/empty-state"
import { InboxSectionEmptyDemo } from "@/components/examples/inbox-screen/section-empty"
import { InboxPopulatedPatternDemo } from "@/components/examples/inbox-screen/populated"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "inbox-screen",
  title: "Inbox screen",
  description:
    "收件箱组合块：All、Suggestions、Comments、Requests & invites、Verification 五个分区，带分区专属筛选、日期范围菜单、更多菜单和各自的空状态。",
  group: "Blocks",
  examples: [
    {
      id: "empty",
      title: "Empty inbox",
      description:
        "不传 items 时显示对应分区的空状态；默认分区为 All，筛选项是 Unread / Read，日期范围默认 Last 30 days。",
      render: <InboxEmptyDemo />,
      code: exampleSources["inbox-screen/empty"],
    },
    {
      id: "items",
      title: "With items",
      description:
        "传入 items 后按当前分区与筛选项过滤；日期范围、标记全部已读和选择条目的回调都显示在演示状态行。",
      render: <InboxPopulatedDemo />,
      code: exampleSources["inbox-screen/items"],
    },
    {
      id: "list",
      title: "Inbox list",
      description:
        "独立使用 InboxList，点击条目会通过 onItemSelect 更新选中状态；未读条目用圆点和 data-unread 标记。",
      render: <InboxListDemo />,
      code: exampleSources["inbox-screen/list"],
    },
    {
      id: "empty-state",
      title: "Empty state",
      description:
        "独立使用 InboxEmptyState，可覆盖 title、description 和 icon；切换分段按钮查看默认与 Verification 文案。",
      render: <InboxEmptyStateDemo />,
      code: exampleSources["inbox-screen/empty-state"],
    },
  ],
  anatomy: `<InboxScreen defaultSection="all" items={items}>
  <InboxSidebar activeSection={activeSection} onSectionChange={setActiveSection} />
  <main>
    <InboxEmptyState title="Nothing needs your attention" />
    <InboxList items={filteredItems} onItemSelect={openItem} />
  </main>
</InboxScreen>`,
  props: [
    {
      part: "InboxScreen",
      props: [
        {
          name: "defaultSection / section",
          type: '"all" | "suggestion" | "comment" | "request" | "verification"',
          default: '"all"',
          description:
            "受控或非受控的当前分区；分区变化时（包括外部传入新的 section）会把筛选项重置为该分区的默认值。",
        },
        {
          name: "onSectionChange",
          type: "(section: InboxSection) => void",
          description: "分区切换回调。",
        },
        {
          name: "items",
          type: "InboxItem[]",
          default: "[]",
          description:
            "收件箱条目；每项包含 id、section、可选 category/kind/page/time/description 以及 unread 状态。传入新数组时会同步替换内部列表。",
        },
        {
          name: "onDateRangeChange",
          type: "(range: string) => void",
          description: "从日期菜单选择预设范围时触发。",
        },
        {
          name: "onMarkAllRead",
          type: "() => void",
          description:
            "点击 More actions 菜单的 Mark all as read 时触发，同时把本地条目全部标记为已读。",
        },
        {
          name: "onItemSelect",
          type: "(item: InboxItem) => void",
          description: "点击列表条目时触发。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如高度和宽度。",
        },
      ],
    },
    {
      part: "InboxSidebar",
      props: [
        {
          name: "activeSection",
          type: "InboxSection",
          description: "当前选中的分区。",
        },
        {
          name: "onSectionChange",
          type: "(section: InboxSection) => void",
          description: "点击分区行时触发。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类；默认宽 280px、32px 行高。",
        },
      ],
    },
    {
      part: "InboxEmptyState",
      props: [
        {
          name: "title",
          type: "ReactNode",
          default: '"Nothing needs your attention"',
          description: "空状态标题，InboxScreen 会按分区自动传入。",
        },
        {
          name: "description",
          type: "ReactNode",
          default: '"Comments, suggestions, requests and invitations that need you here."',
          description: "空状态说明。",
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "图标插槽，默认收件箱图标。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "InboxList",
      props: [
        {
          name: "items",
          type: "InboxItem[]",
          description: "必填。要渲染的条目数组。",
        },
        {
          name: "onItemSelect",
          type: "(item: InboxItem) => void",
          description: "条目点击回调。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "Tab / Shift+Tab",
      action: "在侧栏分区、筛选分段按钮、日期菜单和更多菜单之间移动",
    },
    { keys: "Enter / Space", action: "切换分区或筛选、打开菜单、选择菜单项" },
    { keys: "Arrow Up / Arrow Down", action: "在日期范围菜单项之间移动" },
    { keys: "Escape", action: "关闭已打开的日期或更多菜单并归还焦点" },
  ],
  stylingHooks: [
    { name: 'data-slot="inbox-screen"', description: "根元素。" },
    { name: 'data-slot="inbox-rail"', description: "56px 装饰性图标 rail。" },
    {
      name: 'data-slot="inbox-sidebar" / "inbox-section-item"',
      description: "280px 侧栏与 32px 分区行；当前项带 data-active 与 aria-current。",
    },
    {
      name: 'data-slot="inbox-toolbar"',
      description: "筛选、日期范围与更多操作所在工具条。",
    },
    {
      name: 'data-slot="inbox-empty-state"',
      description: '空状态容器，role="status"。',
    },
    {
      name: 'data-slot="inbox-list" / "inbox-list-row" / "inbox-item"',
      description:
        "条目列表、li 行容器（未读行带 data-unread）与行按钮。",
    },
    {
      name: 'data-component="inbox-screen"',
      description: "根组件级选择器。",
    },
  ],
  classNameContract: [
    {
      part: "InboxScreen",
      accepts: "height, min-h-*, max-h-*, width, max-w-*, margin, placement",
      guidance: "只改整体尺寸；内部 280px 侧栏、内容最大宽度和滚动由组件决定。",
    },
    {
      part: "InboxEmptyState",
      accepts: "margin, padding, placement",
      guidance: "不要改字号、颜色或图标容器尺寸。",
    },
    {
      part: "InboxList",
      accepts: "gap, margin, placement",
      guidance: "条目行样式固定，未读圆点由 li 行上的 data-unread 控制。",
    },
  ],
  accessibility: [
    '侧栏是带 aria-label="Inbox" 的 aside，分区导航是 nav aria-label="Inbox sections"；当前分区按钮设置 aria-current="page"。',
    "筛选项使用 SegmentedControl（ToggleGroup），按钮通过 aria-pressed 表达当前筛选；切换分区时筛选项与按下状态同步重置。",
    "日期范围菜单与更多菜单使用 Base UI Menu，触发器带 aria-label，菜单项使用 menuitemradio / menuitem 角色。",
    '空状态容器是 role="status"，分区切换后读屏器会宣告新的空状态标题和说明。',
    "有 items 时每个条目是可聚焦按钮，未读状态同时用品牌色圆点和 data-unread 属性表达，不只靠颜色区分。",
  ],
  gotchas: [
    "items 通过 effect 同步到内部状态，传入新的数组引用会替换当前列表（包括重置已读修改）；父层应保持稳定引用或在数据变化时重新传入。",
    "section 与 comment 等分区的筛选项依赖 item.category 精确匹配（例如 mentions、my-pages、agent）；未设置 category 的条目在非 All 筛选项下不会显示。",
    "All 分区的筛选值是 unread / read，按 item.unread 判定；item.unread 省略时视为未读。",
    "点击 Mark all as read 会把本地全部条目改为已读，因此当前在 Unread 筛选下会立即变成空状态。",
  ],
  patterns: [
    {
      title: "Section-specific empty state",
      description:
        "每个分区都有独立文案，例如 Suggestions 是 No suggestions right now，Verification 是 No verification updates right now。",
      render: <InboxSectionEmptyDemo />,
      code: exampleSources["inbox-screen/section-empty"],
    },
    {
      title: "Populated inbox",
      description:
        "将条目按 section/category 填入，配合筛选和更多菜单完成批量已读操作；回调结果写入状态行。",
      render: <InboxPopulatedPatternDemo />,
      code: exampleSources["inbox-screen/populated"],
    },
  ],
})
