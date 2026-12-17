import { SiteConfigScreenDemo } from "@/components/examples/site-config-screen/default"
import { SiteConfigSourceDemo } from "@/components/examples/site-config-screen/source"
import { SiteConfigBannerDemo } from "@/components/examples/site-config-screen/banner"
import { SiteConfigPreviewSourceDemo } from "@/components/examples/site-config-screen/preview-source"
import { SiteConfigEditPersistDemo } from "@/components/examples/site-config-screen/edit-persist"
import { SiteConfigOpenSourceDemo } from "@/components/examples/site-config-screen/open-source"
import { SiteConfigAnnouncementBannerDemo } from "@/components/examples/site-config-screen/announcement-banner"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "site-config-screen",
  title: "Site config",
  description:
    "docs.json 站点设置组合块：280px 分组侧栏（General、Styling、Branding、Typography、Navbar、Footer、Banner、Codeblocks、Navigation、API reference、Redirects、SEO、Analytics、404、Variables）、表单编辑区、实时预览面板和 Source mode 源码视图。",
  group: "Blocks",
  examples: [
    {
      id: "default",
      title: "Form and live preview",
      description:
        "侧栏按钮切换当前分区并用 aria-current 标记；编辑 Name、Banner 等字段会实时反映到右侧预览面板，回调结果写入状态行。",
      render: <SiteConfigScreenDemo />,
      code: exampleSources["site-config-screen/default"],
    },
    {
      id: "source",
      title: "Source mode",
      description:
        "侧栏底部 Source mode 开关打开后隐藏表单和预览，显示 docs.json 源码；切换分区会自动退出源码模式。",
      render: <SiteConfigSourceDemo />,
      code: exampleSources["site-config-screen/source"],
    },
    {
      id: "banner",
      title: "Banner preview",
      description:
        "Banner 分区默认打开 Show banner，右侧预览立即显示公告条；修改 Banner message 会同步更新。",
      render: <SiteConfigBannerDemo />,
      code: exampleSources["site-config-screen/banner"],
    },
    {
      id: "preview-source",
      title: "Preview and source",
      description:
        "独立使用 SiteConfigPreview 与 SiteConfigSource，用 switch 在实时预览和 docs.json 源码之间切换。",
      render: <SiteConfigPreviewSourceDemo />,
      code: exampleSources["site-config-screen/preview-source"],
    },
  ],
  anatomy: `<SiteConfigScreen defaultValue={{ name: "Docs", showBanner: true }}>
  <aside aria-label="Site settings">...</aside>
  <main>
    <SiteConfigPreview value={config} />
    <SiteConfigSource value={config} />
  </main>
</SiteConfigScreen>`,
  props: [
    {
      part: "SiteConfigScreen",
      props: [
        {
          name: "defaultSection",
          type: "SiteSectionId",
          default: '"general"',
          description:
            "初始分区，可选 general、styling、branding、typography、navbar、footer、banner、codeblocks、navigation、api-reference、redirects、seo、analytics、not-found、variables。",
        },
        {
          name: "defaultSourceMode",
          type: "boolean",
          default: "false",
          description: "初始是否显示 docs.json 源码视图。",
        },
        {
          name: "defaultValue",
          type: "Partial<SiteConfigValue>",
          description:
            "覆盖 DEFAULT_SITE_CONFIG 的初始配置，用于 name、banner、navbar、footer 等字段。",
        },
        {
          name: "onSectionChange",
          type: "(section: SiteSectionId) => void",
          description: "分区切换回调。",
        },
        {
          name: "onSourceModeChange",
          type: "(sourceMode: boolean) => void",
          description: "Source mode 开关变化回调。",
        },
        {
          name: "onChange",
          type: "(value: SiteConfigValue) => void",
          description: "任一字段修改后以完整配置对象回调。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如高度和宽度。",
        },
      ],
    },
    {
      part: "SiteConfigPreview",
      props: [
        {
          name: "value",
          type: "SiteConfigValue",
          description:
            "必填。预览读取名称、描述、主题、banner、导航项、字体、API Base URL 和页脚社交链接。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 self-start、position。",
        },
      ],
    },
    {
      part: "SiteConfigSource",
      props: [
        {
          name: "value",
          type: "SiteConfigValue",
          description: "必填。以 2 空格缩进序列化成 docs.json 源码。",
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
      action: "在侧栏分区、表单字段、控件和 Source mode 开关之间移动",
    },
    { keys: "Enter / Space", action: "切换分区、开关字段、打开 Select" },
    { keys: "Arrow Up / Arrow Down", action: "在 Select 选项之间移动" },
    { keys: "Escape", action: "关闭 Select 弹层" },
  ],
  stylingHooks: [
    { name: 'data-slot="site-config-screen"', description: "根元素。" },
    {
      name: 'data-slot="site-config-sidebar" / "site-config-nav-item"',
      description: "280px 侧栏与 32px 分区行；当前行带 data-active 与 aria-current。",
    },
    {
      name: 'data-slot="site-config-form" / "site-config-row"',
      description: "表单列与单个字段容器。",
    },
    {
      name: 'data-slot="site-config-preview"',
      description: '实时预览面板，role="region"、aria-label="Live preview"。',
    },
    {
      name: 'data-slot="site-config-preview-banner"',
      description: "预览里的公告条，仅在 showBanner 为 true 时渲染。",
    },
    {
      name: 'data-slot="site-config-source"',
      description: "Source mode 源码区域。",
    },
    {
      name: 'data-component="site-config-screen"',
      description: "根组件级选择器。",
    },
  ],
  classNameContract: [
    {
      part: "SiteConfigScreen",
      accepts: "height, min-h-*, max-h-*, width, max-w-*, margin, placement",
      guidance: "只改整体尺寸；内部侧栏宽度、滚动和两列布局由组件决定。",
    },
    {
      part: "SiteConfigPreview",
      accepts: "self-*, position, top-*, margin, placement",
      guidance: "不要改字体、颜色和边框；预览内容由 value 驱动。",
    },
    {
      part: "SiteConfigSource",
      accepts: "margin, placement",
      guidance: "源码区最大高度和滚动由组件控制。",
    },
  ],
  accessibility: [
    '侧栏是 aside aria-label="Site settings"，分区导航是 nav aria-label="Site configuration sections"，当前分区按钮设置 aria-current="page"。',
    "主区域用 h1 显示当前分区标签并带面包屑导航；Source mode 开关通过 label htmlFor 关联 Switch，名称为 Source mode。",
    'Source mode 区域是 role="region" + aria-label="Site configuration source"；实时预览是 role="region" + aria-label="Live preview"。',
    "字段用 Field + FieldLabel 关联 Input/Textarea；Select 触发器带 aria-label 等于字段标题。",
    "列表增删条目使用 aria-label 标注的 ul 和带 Remove ... 名称的按钮，删除后可聚焦按钮消失时需由父层保证焦点回退。",
  ],
  gotchas: [
    "Source mode 打开时点击任意侧栏分区会退出源码模式并显示该分区表单。",
    "预览里的主题和默认模式显示的是配置值的小写原值（例如 luxe、system），不要和 Select 的显示 label 混淆。",
    "Redirects 需要 source 与 destination 都非空才可添加；Variables 需要 key 非空，且重复的 key 会被忽略。",
    "Navigation items 初始包含 Introduction 与 Quickstart，重复名称不会再次追加。",
    "defaultValue 只在初始化时合并，之后配置由组件内部状态管理并通过 onChange 向上同步。",
  ],
  patterns: [
    {
      title: "Edit and persist docs.json",
      description:
        "用 onChange 接收完整配置对象并写回 docs.json，用 onSourceModeChange 同步编辑器模式；演示状态行显示当前模式和最近一次保存。",
      render: <SiteConfigEditPersistDemo />,
      code: exampleSources["site-config-screen/edit-persist"],
    },
    {
      title: "Open in source mode",
      description:
        "直接以源码视图打开 SEO 分区并预置站点名称与组织名，便于对照初始 docs.json。",
      render: <SiteConfigOpenSourceDemo />,
      code: exampleSources["site-config-screen/open-source"],
    },
    {
      title: "Announcement banner",
      description:
        "预置自定义 Banner message，修改字段时 onChange 同步状态行显示当前公告内容。",
      render: <SiteConfigAnnouncementBannerDemo />,
      code: exampleSources["site-config-screen/announcement-banner"],
    },
  ],
})
