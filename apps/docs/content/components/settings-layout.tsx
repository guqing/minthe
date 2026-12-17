import { SettingsLayoutDefaultDemo } from "@/components/examples/settings-layout/default"
import { SettingsLayoutCustomSectionsDemo } from "@/components/examples/settings-layout/custom-sections"
import { SettingsLayoutSidebarFooterDemo } from "@/components/examples/settings-layout/sidebar-footer"
import { SettingsLayoutProjectSettingsPageDemo } from "@/components/examples/settings-layout/project-settings-page"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "settings-layout",
  title: "Settings layout",
  description:
    "设置页外壳：左侧复用 Rail，中间是 280px 的 Project / Organization / Personal 分组导航，右侧是独立滚动的设置内容插槽。",
  group: "Blocks",
  examples: [
    {
      id: "default",
      title: "Settings shell",
      description:
        "默认包含项目、组织和个人的常用设置分区；点击导航项更新 aria-current，并触发 onSelect，右侧标题和说明随之切换。",
      render: <SettingsLayoutDefaultDemo />,
      code: exampleSources["settings-layout/default"],
    },
    {
      id: "custom-sections",
      title: "Custom sections",
      description:
        "传自定义 sections 并隐藏 Rail（rail={null}），侧栏和内容插槽保持同样布局；选择状态驱动右侧内容。",
      render: <SettingsLayoutCustomSectionsDemo />,
      code: exampleSources["settings-layout/custom-sections"],
    },
    {
      id: "sidebar-footer",
      title: "Sidebar footer",
      description:
        "sidebarFooter 固定在侧栏底部，适合放套餐状态和升级入口；内容区独立滚动并显示选择反馈。",
      render: <SettingsLayoutSidebarFooterDemo />,
      code: exampleSources["settings-layout/sidebar-footer"],
    },
  ],
  anatomy: `<SettingsLayout
  activeId={activeId}
  onSelect={(item) => setActiveId(item.id)}
  rail={<Rail activeId="settings" />}
  sidebarFooter={<PlanBadge />}
>
  <SettingsPage />
</SettingsLayout>`,
  props: [
    {
      part: "SettingsLayout",
      props: [
        {
          name: "sections",
          type: "SettingsNavSection[]",
          description:
            "侧栏导航分区。每组包含 id、label 和 items；每项包含 id、label，可选 icon、href、active、onSelect。",
        },
        {
          name: "activeId / onSelect",
          type: "string / (item: SettingsNavItem) => void",
          description:
            "当前激活项；非受控时点击会更新内部状态，并始终调用 onSelect。",
        },
        {
          name: "title",
          type: "ReactNode",
          default: '"Settings"',
          description: "侧栏顶部标题；传 null 可隐藏。",
        },
        {
          name: "rail",
          type: "ReactNode",
          description:
            "左侧轨道插槽，默认渲染 Rail 且 activeId 为 settings；传 null 可隐藏。",
        },
        {
          name: "sidebarFooter",
          type: "ReactNode",
          description: "侧栏底部固定插槽，用于套餐或帮助入口。",
        },
        {
          name: "ariaLabel / className",
          type: "string / string",
          description:
            "nav 的可访问名称；className 只接受布局类，例如 height、overflow。",
        },
        {
          name: "children",
          type: "ReactNode",
          description:
            "右侧内容插槽，内部已有 max-w-3xl 和响应式内边距。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在 Rail、设置导航项和内容表单之间移动焦点" },
    { keys: "Enter / Space", action: "切换设置分区或进入链接项" },
    { keys: "PageUp / PageDown", action: "内容列独立滚动" },
  ],
  stylingHooks: [
    {
      name: 'data-slot="settings-layout"',
      description: "根容器，h-dvh、bg-background。",
    },
    {
      name: 'data-slot="settings-sidebar"',
      description: "280px（w-70）设置侧栏，bg-sidebar。",
    },
    { name: 'data-slot="settings-section"', description: "导航分组。" },
    {
      name: 'data-slot="settings-nav-item"',
      description: "32px 导航项，激活时 bg-sidebar-accent。",
    },
    {
      name: 'data-slot="settings-sidebar-footer"',
      description: "侧栏底部插槽（传入 sidebarFooter 时）。",
    },
    {
      name: 'data-slot="settings-content"',
      description: "右侧独立滚动内容区。",
    },
  ],
  classNameContract: [
    {
      part: "SettingsLayout",
      accepts: "height, min-height, position, margin, overflow",
      guidance:
        "只改外框布局。Rail 宽 56px、设置侧栏宽 280px、内容区滚动和间距由组件决定。",
    },
  ],
  accessibility: [
    "侧栏导航是带 aria-label 的 nav，当前项设置 aria-current=\"page\"。",
    "分组标题使用 h2，侧栏标题也使用标题元素，便于读屏按标题跳转。",
    "导航项支持 href 时渲染为锚点；没有 href 时作为按钮触发选择回调。",
    "Rail 和内容区语义独立，右侧内容区可独立滚动且不遮挡侧栏。",
  ],
  gotchas: [
    "默认根容器高度为 h-dvh；嵌入文档或弹层时用 className 覆盖高度。",
    "非受控模式会维护内部 active 状态；如果同时传 activeId，就必须在 onSelect 中更新它。",
    "rail={null} 会在没有左侧轨道的情况下保留设置侧栏；需要移动端隐藏侧栏时请在上层容器处理。",
  ],
  patterns: [
    {
      title: "Project settings page",
      description:
        "页面主体只负责传内容和响应 onSelect；导航分区与侧栏状态由 SettingsLayout 管理，保存按钮在内容区给出反馈。",
      render: <SettingsLayoutProjectSettingsPageDemo />,
      code: exampleSources["settings-layout/project-settings-page"],
    },
  ],
})
