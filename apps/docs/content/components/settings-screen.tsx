import { SettingsSectionsDemo } from "@/components/examples/settings-screen/sections"
import { SettingsDangerZoneDemo } from "@/components/examples/settings-screen/danger-zone"
import { SettingsRowDemo } from "@/components/examples/settings-screen/settings-row"
import { SettingsComposePageDemo } from "@/components/examples/settings-screen/compose-page"
import { SettingsDangerZonePlacementDemo } from "@/components/examples/settings-screen/danger-zone-placement"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "settings-screen",
  title: "Settings screen",
  description:
    "项目、组织和个人的设置页组合块：280px 侧栏导航、设置分组卡片、开关行、选择行、危险操作区，以及 Domain setup、Site、Billing、API keys、Notifications 等可组合分区。",
  group: "Blocks",
  examples: [
    {
      id: "sections",
      title: "Settings sections",
      description:
        "用 SettingsSidebar + SettingsMain 组合各分区；点击侧栏切换 Domain setup、Site、Billing、API keys 和 Notifications，标题、面包屑与状态行同步更新。",
      render: <SettingsSectionsDemo />,
      code: exampleSources["settings-screen/sections"],
    },
    {
      id: "danger-zone",
      title: "Danger zone",
      description:
        "不可逆操作放进 SettingsDangerZone，使用 destructive 语义色和 destructive 按钮；点击后在状态行显示结果。",
      render: <SettingsDangerZoneDemo />,
      code: exampleSources["settings-screen/danger-zone"],
    },
    {
      id: "settings-row",
      title: "Settings rows",
      description:
        "组合 SettingsSection、SettingsCard、SettingsRow、SettingsSwitchRow 和 SettingsSelectRow；开关与选择变化会更新状态行。",
      render: <SettingsRowDemo />,
      code: exampleSources["settings-screen/settings-row"],
    },
  ],
  anatomy: `<SettingsScreen>
  <SettingsSidebar>
    <SettingsSidebarSection title="Project">
      <SettingsSidebarItem icon={<Globe />} active>Domain setup</SettingsSidebarItem>
    </SettingsSidebarSection>
    <SettingsSidebarCard title="Site configuration" description="Theme, colors and logo." />
  </SettingsSidebar>
  <SettingsMain>
    <SettingsContent>
      <SettingsHeader breadcrumb={["Project", "Domain setup"]} title="Set up your custom domain" />
      <SettingsSection title="Custom domain">
        <SettingsCard>
          <SettingsRow title="Project name" description="Shown in the topbar of your docs." action={<Input />} />
          <SettingsSwitchRow title="Thumbs rating" description="Enable thumbs up/down on your site" />
        </SettingsCard>
      </SettingsSection>
      <DomainSetupSection />
      <SiteSection />
      <BillingSection />
      <ApiKeysSection />
      <NotificationsSection />
      <SettingsDangerZone actionLabel="Reset editor" />
    </SettingsContent>
  </SettingsMain>
</SettingsScreen>`,
  props: [
    {
      part: "SettingsScreen",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "只接受布局类；根容器自身是横向 flex，内置 56px 装饰性 rail 在 sm 以上显示。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "SettingsSidebar 与 SettingsMain 两部分。",
        },
      ],
    },
    {
      part: "SettingsSidebar / SettingsSidebarSection / SettingsSidebarItem",
      props: [
        {
          name: "title",
          type: "ReactNode",
          description: "侧栏标题或分组标题；SettingsSidebar 默认 Settings 并用作 aside 的 aria-label。",
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "导航行左侧图标，16px 语义 icon 色。",
        },
        {
          name: "active",
          type: "boolean",
          default: "false",
          description: '选中态：accent 底色，并设置 aria-current="page" 与 data-active。',
        },
        {
          name: "href / onSelect",
          type: "string / () => void",
          description: "传 href 渲染为锚点，否则渲染为 32px 高的按钮并调用 onSelect。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用导航行并阻止点击。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "SettingsSidebarCard",
      props: [
        { name: "icon", type: "ReactNode", description: "卡片左侧图标。" },
        {
          name: "title / description",
          type: "ReactNode",
          description: "卡片标题与说明。",
        },
        {
          name: "href / onSelect",
          type: "string / () => void",
          description: "作为链接或按钮触发。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "SettingsMain / SettingsContent / SettingsHeader",
      props: [
        {
          name: "breadcrumb",
          type: "string[]",
          description: 'Header 面包屑，使用 nav aria-label="Breadcrumb"，最后一项 aria-current="page"。',
        },
        {
          name: "title / description",
          type: "ReactNode",
          description: "页面标题与可选说明。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "SettingsSection / SettingsCard / SettingsRow",
      props: [
        {
          name: "title",
          type: "ReactNode",
          description: "Section 标题，自动生成 aria-labelledby 关联。",
        },
        {
          name: "action",
          type: "ReactNode",
          description: "Section 或 Row 右侧操作区。",
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "SettingsRow 左侧 32px 图标容器。",
        },
        {
          name: "description",
          type: "ReactNode",
          description: "行或分区的辅助说明。",
        },
        {
          name: "disabled / destructive",
          type: "boolean",
          default: "false",
          description: "禁用半透明或使用 destructive 文字。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "SettingsSwitchRow",
      props: [
        {
          name: "icon / description",
          type: "ReactNode",
          description: "行左侧图标与辅助说明。",
        },
        {
          name: "title",
          type: "ReactNode",
          description: "可见标题，同时通过 label htmlFor 作为 Switch 的可访问名称。",
        },
        {
          name: "id",
          type: "string",
          description: "Switch 的 id；省略时自动生成并关联 label。",
        },
        {
          name: "checked / defaultChecked / onCheckedChange",
          type: "Switch props",
          description: "原样透传给 Base UI Switch。",
        },
        {
          name: "name / required / readOnly",
          type: "string / boolean / boolean",
          description: "原样透传给表单中的 Base UI Switch。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用开关并设置 data-disabled。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "SettingsSelectRow",
      props: [
        {
          name: "icon / description",
          type: "ReactNode",
          description: "行左侧图标与辅助说明。",
        },
        {
          name: "title",
          type: "string",
          description: "必填。可见标题，同时作为 Select 触发器的 aria-label。",
        },
        {
          name: "options",
          type: "{ label: string; value: string }[]",
          description: "必填。选项列表。",
        },
        {
          name: "value / defaultValue",
          type: "string | null",
          description: "受控或非受控选择值。",
        },
        {
          name: "onValueChange",
          type: "(value: string | null) => void",
          description: "选择值变化时触发。",
        },
        {
          name: "placeholder",
          type: "string",
          default: '"Select"',
          description: "未选择时 SelectValue 的占位文字。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用选择控件并设置 data-disabled。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "SettingsDangerZone",
      props: [
        {
          name: "title",
          type: "string",
          default: '"Danger zone"',
          description: "区域标题，也是 section 的可访问名称。",
        },
        {
          name: "description",
          type: "ReactNode",
          description: "说明危险操作的影响。",
        },
        {
          name: "actionLabel",
          type: "string",
          description: "必填。destructive 按钮文字。",
        },
        {
          name: "onAction",
          type: "() => void",
          description: "点击危险操作按钮时触发。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用危险操作按钮。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "DomainSetupSection",
      props: [
        {
          name: "defaultDomains",
          type: "string[]",
          default: "[]",
          description: "初始已添加的域名列表。",
        },
        {
          name: "onAddDomain",
          type: "(domain: string) => void",
          description: "点击 Add domain 后回调，输入为空时按钮禁用。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "SiteSection",
      props: [
        {
          name: "defaultProjectName",
          type: "string",
          default: '"Mintlify Starter Kit"',
          description: "Project name 初始值。",
        },
        {
          name: "onSave",
          type: "(name: string) => void",
          description: "修改后点击 Save 触发，保存后按钮回到禁用并显示 Saved 状态。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "BillingSection",
      props: [
        {
          name: "defaultPlan",
          type: '"free" | "pro" | "enterprise"',
          default: '"free"',
          description: "单选卡片初始选中的方案。",
        },
        {
          name: "currentPlan",
          type: '"free" | "pro" | "enterprise"',
          default: '"free"',
          description: "当前生效方案，对应按钮显示为禁用的 Current plan。",
        },
        {
          name: "onPlanChange",
          type: "(plan: BillingPlan) => void",
          description: "切换方案单选时触发。",
        },
        {
          name: "onUpgrade",
          type: "(plan: BillingPlan) => void",
          description: "非当前、非 Enterprise 方案点击 Upgrade 时触发。",
        },
        {
          name: "onContact",
          type: "() => void",
          description: "Enterprise 方案点击 Contact us 时触发。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "ApiKeysSection",
      props: [
        {
          name: "projectId",
          type: "string",
          default: '"6af51bb0b5d93c1125a42121"',
          description: "只读 Project ID 输入框的值，复制按钮写入剪贴板。",
        },
        {
          name: "onCreateKey",
          type: '(kind: "admin" | "assistant") => void',
          description: "创建 Admin 或 Assistant key 时触发，并在对应卡片追加 Created 行。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "NotificationsSection",
      props: [
        {
          name: "defaultPreferences",
          type: "Partial<Record<NotificationKey, boolean>>",
          description: "覆盖默认通知开关状态，只在首次渲染读取。",
        },
        {
          name: "onPreferenceChange",
          type: "(key: NotificationKey, checked: boolean) => void",
          description: "任一通知开关变化时触发。",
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
    { keys: "Tab / Shift+Tab", action: "在侧栏导航、输入框、开关和按钮之间移动" },
    { keys: "Enter / Space", action: "激活导航项、切换开关、打开 Select" },
    {
      keys: "Arrow Up / Arrow Down",
      action: "在 Select 弹出列表中移动选项，Enter 确认，Escape 关闭",
    },
  ],
  stylingHooks: [
    {
      name: 'data-slot="settings-screen" / "settings-rail"',
      description: "根容器与 56px 装饰性 rail。",
    },
    {
      name: 'data-slot="settings-sidebar" / "settings-main"',
      description: "280px 侧栏与主内容滚动区。",
    },
    {
      name: 'data-slot="settings-sidebar-item"',
      description: "32px 高导航行；带 data-active 与 aria-current。",
    },
    {
      name: 'data-slot="settings-section" / "settings-card"',
      description: "带标题的分区与卡片容器。",
    },
    {
      name: 'data-slot="settings-row" / "settings-row-icon" / "settings-row-action"',
      description: "设置行、左侧图标框与右侧操作区。",
    },
    {
      name: 'data-slot="settings-danger-zone"',
      description: "危险操作区域。",
    },
    {
      name: 'data-component="settings-screen"',
      description: "根组件级选择器。",
    },
  ],
  classNameContract: [
    {
      part: "SettingsScreen",
      accepts: "height, min-h-*, max-h-*, max-w-*, margin, placement",
      guidance: "只改整体尺寸和位置；背景、overflow 和 flex 布局由组件决定。",
    },
    {
      part: "SettingsSidebar",
      accepts: "width, margin, padding, overflow-*",
      guidance: "默认宽 280px；不要通过 className 改背景或边框。",
    },
    {
      part: "SettingsMain / SettingsContent",
      accepts: "padding, gap, max-w-*, margin, placement",
      guidance: "内容列默认 max-w-3xl 居中；只做布局微调。",
    },
    {
      part: "SettingsRow / SettingsSwitchRow / SettingsSection",
      accepts: "margin, padding, gap, placement",
      guidance:
        "不要改字号、颜色和边框粗细，需要视觉变体请扩展 token 或组合新组件。",
    },
  ],
  accessibility: [
    '侧栏使用 aside 并带可访问名称（默认取 title，例如 Settings），主内容使用 main，面包屑使用 nav aria-label="Breadcrumb"。',
    '当前导航项设置 aria-current="page" 和 data-active；纯图标按钮（如复制 Project ID）必须提供 aria-label。',
    "SettingsSwitchRow 用 label htmlFor 关联 Switch，并通过 aria-describedby 关联说明文字，读屏器名称就是可见行标题。",
    '保存、复制和创建密钥的结果通过 role="status" + aria-live="polite" 宣告。',
    "危险操作区域是带 aria-label 的 section，按钮使用 destructive 变体，但仍需聚焦可见。",
  ],
  gotchas: [
    "SettingsScreen 内置一条 sm 以上显示的 56px 装饰性 rail（aria-hidden），嵌入窄容器时可以忽略，不会暴露多余的可访问元素。",
    "DomainSetupSection 的 Add domain 在输入为空时禁用；添加成功后输入框清空并进入待验证列表。",
    "SiteSection 的 Save 只在 Project name 相对已保存值发生变化时启用，保存后显示 Saved。",
    "BillingSection 的方案卡片用 RadioGroup 实现单选；Upgrade 只对非当前、非 Enterprise 方案显示，Enterprise 显示 Contact us。",
    "NotificationsSection 的 defaultPreferences 只在首次渲染时读取，之后通过受控回调由父层持久化。",
  ],
  patterns: [
    {
      title: "Compose a settings page",
      description:
        "在 SettingsMain / SettingsContent 中用 SettingsHeader 和 SiteSection 组合单个分区，onSave 回调把保存结果写入状态行。",
      render: <SettingsComposePageDemo />,
      code: exampleSources["settings-screen/compose-page"],
    },
    {
      title: "Danger zone placement",
      description:
        "把危险操作放在设置分区末尾，用 SettingsDangerZone 统一视觉与 aria 名称。",
      render: <SettingsDangerZonePlacementDemo />,
      code: exampleSources["settings-screen/danger-zone-placement"],
    },
  ],
})
