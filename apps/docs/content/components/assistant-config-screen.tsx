import { AssistantConfigScreenDemo } from "@/components/examples/assistant-config-screen/configure"
import { AssistantConfigPrefilledDemo } from "@/components/examples/assistant-config-screen/prefilled"
import { AssistantTrialBannerDemo } from "@/components/examples/assistant-config-screen/trial-banner"
import { AssistantPersistSettingsDemo } from "@/components/examples/assistant-config-screen/persist-settings"
import { AssistantPreloadedConfigDemo } from "@/components/examples/assistant-config-screen/preloaded-config"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "assistant-config-screen",
  title: "Assistant config",
  description:
    "Assistant 配置页组合块：总开关、支持与销售邮箱、联系表单、搜索域名、Bot protection 分段控件和最多 3 条 Starter questions，以及可关闭的试用横幅。",
  group: "Blocks",
  examples: [
    {
      id: "configure",
      title: "Configure assistant",
      description:
        "响应处理卡片里修改 Support email 或 Sales email 后 Save changes 才启用；保存、添加域名、添加问题和 Explore plans 的回调都显示在演示状态行。",
      render: <AssistantConfigScreenDemo />,
      code: exampleSources["assistant-config-screen/configure"],
    },
    {
      id: "prefilled",
      title: "Existing domains and questions",
      description:
        "通过默认值回填 docs.example.com 和一条已有 Starter question，计数徽章和列表会随之显示。",
      render: <AssistantConfigPrefilledDemo />,
      code: exampleSources["assistant-config-screen/prefilled"],
    },
    {
      id: "trial-banner",
      title: "Trial banner",
      description:
        "独立使用 AssistantTrialBanner：点击 Dismiss 后由父层移除横幅并可重新显示，Explore plans 回调写入状态行。",
      render: <AssistantTrialBannerDemo />,
      code: exampleSources["assistant-config-screen/trial-banner"],
    },
  ],
  anatomy: `<AssistantConfigScreen>
  <aside aria-label="Assistant navigation">Configure</aside>
  <main>
    <AssistantTrialBanner onExplorePlans={openPlans} onDismiss={hideBanner} />
    <ToggleRow title="Assistant" checked={enabled} />
    <ToggleRow title="Contact form" checked={contactForm} />
    <ToggleRow title="Search Domains" checked={searchDomains} />
    <SegmentedControl aria-label="Bot protection">
      <SegmentedControlItem value="invisible">Invisible</SegmentedControlItem>
      <SegmentedControlItem value="captcha">CAPTCHA</SegmentedControlItem>
    </SegmentedControl>
  </main>
</AssistantConfigScreen>`,
  props: [
    {
      part: "AssistantConfigScreen",
      props: [
        {
          name: "defaultEnabled",
          type: "boolean",
          default: "true",
          description: "Assistant 总开关初始状态，标题旁显示 Enabled / Disabled 徽章。",
        },
        {
          name: "defaultSupportEmail / defaultSalesEmail",
          type: "string",
          description: "路由邮箱初始值，默认 support@example.com 与 sales@example.com。",
        },
        {
          name: "defaultContactForm",
          type: "boolean",
          default: "false",
          description: "Contact form 开关初始值。",
        },
        {
          name: "defaultSearchDomains",
          type: "boolean",
          default: "false",
          description: "Search Domains 开关初始值；关闭时域名输入和 Add domain 禁用。",
        },
        {
          name: "defaultDomains",
          type: "string[]",
          default: "[]",
          description: "已配置的搜索域名。",
        },
        {
          name: "defaultBotProtection",
          type: '"invisible" | "captcha"',
          default: '"invisible"',
          description: "Bot protection 分段控件初始值。",
        },
        {
          name: "defaultStarterQuestions",
          type: "string[]",
          default: "[]",
          description: "已有 Starter questions，最多 3 条。",
        },
        {
          name: "showTrialBanner",
          type: "boolean",
          default: "true",
          description: "是否显示顶部试用横幅。",
        },
        {
          name: "onSave",
          type: "(value: AssistantConfigValue) => void",
          description: "邮箱有修改且非空时点击 Save changes 触发。",
        },
        {
          name: "onAddDomain / onAddStarterQuestion",
          type: "(value: string) => void",
          description: "添加域名或 Starter question 时触发；空值和重复域名会被忽略。",
        },
        {
          name: "onExplorePlans",
          type: "() => void",
          description: "试用横幅 Explore plans 按钮回调。",
        },
        { name: "className", type: "string", description: "只接受布局类。" },
      ],
    },
    {
      part: "AssistantTrialBanner",
      props: [
        {
          name: "title / description",
          type: "ReactNode",
          description: "横幅标题与说明，标题旁 Dismiss 按钮 aria-label=\"Dismiss\"。",
        },
        {
          name: "onExplorePlans",
          type: "() => void",
          description: "Explore plans 主按钮回调。",
        },
        {
          name: "onDismiss",
          type: "() => void",
          description:
            "关闭按钮回调；在 AssistantConfigScreen 内还会把横幅从界面移除，独立使用时由父层控制。",
        },
        { name: "className", type: "string", description: "只接受布局类。" },
      ],
    },
  ],
  keys: [
    {
      keys: "Tab / Shift+Tab",
      action: "在开关、邮箱输入框、按钮和分段控件之间移动",
    },
    {
      keys: "Enter / Space",
      action: "切换开关、提交保存、添加域名或问题、切换 Bot protection",
    },
    { keys: "Arrow Left / Arrow Right", action: "在 Bot protection 分段按钮之间移动" },
  ],
  stylingHooks: [
    { name: 'data-slot="assistant-config-screen"', description: "根元素。" },
    { name: 'data-slot="assistant-rail"', description: "56px 装饰性 rail。" },
    {
      name: 'data-slot="assistant-sidebar" / "assistant-nav-item"',
      description: "280px 侧栏与 32px Configure 导航行。",
    },
    {
      name: 'data-slot="assistant-trial-banner"',
      description: '试用横幅，role="region"、aria-label="Trial"。',
    },
    {
      name: 'data-slot="assistant-toggle-row" / "assistant-toggle-detail"',
      description: "开关行与展开的附加内容区。",
    },
    {
      name: 'data-slot="assistant-bot-protection" / "assistant-starter-questions"',
      description: "Bot protection 和 Starter questions 区块。",
    },
    {
      name: 'data-component="assistant-config-screen"',
      description: "根组件级选择器。",
    },
  ],
  classNameContract: [
    {
      part: "AssistantConfigScreen",
      accepts: "height, min-h-*, max-h-*, width, max-w-*, margin, placement",
      guidance: "只改整体尺寸；侧栏宽度、内容列最大宽度和滚动由组件决定。",
    },
    {
      part: "AssistantTrialBanner",
      accepts: "margin, placement",
      guidance: "不要改背景、边框或按钮样式。",
    },
  ],
  accessibility: [
    '侧栏是 aside aria-label="Assistant navigation"，导航按钮带 aria-current="page"；主内容有 sr-only 的 h1。',
    "每个开关行用 label htmlFor 关联 Switch，可访问名称等于行标题（Assistant、Contact form、Search Domains）；总开关状态同时显示 Enabled / Disabled 徽章。",
    "Support email、Sales、Domain 和 Starter question 都通过 Field + FieldLabel 关联输入框。",
    "Bot protection 使用 SegmentedControl（ToggleGroup），按钮通过 aria-pressed 表示当前选项，分组通过 aria-labelledby 关联标签。",
    '保存结果通过 role="status" aria-live="polite" 宣告 Saved；删除域名和问题按钮的 aria-label 包含具体值。',
  ],
  gotchas: [
    "Save changes 仅在邮箱相对上次保存值有变更且两个邮箱都非空时启用；只校验非空，不校验邮箱格式。",
    "Search Domains 关闭时 Domain 输入和 Add domain 按钮禁用，但已有域名列表仍然可见。",
    "Starter questions 最多 3 条，达到上限后输入框与 Add question 按钮都会禁用。",
    "AssistantTrialBanner 在独立使用时不会自行消失，关闭行为由父层控制；在 AssistantConfigScreen 内点击 Dismiss 会隐藏横幅并调用 onDismiss。",
    "所有 default* 初始值只在首次渲染读取，后续修改通过内部状态和回调同步。",
  ],
  patterns: [
    {
      title: "Persist assistant settings",
      description:
        "onSave 提供完整 AssistantConfigValue，包含开关、邮箱、域名、Bot protection 和 Starter questions。",
      render: <AssistantPersistSettingsDemo />,
      code: exampleSources["assistant-config-screen/persist-settings"],
    },
    {
      title: "Preloaded domains and questions",
      description:
        "用 Contact form、Search Domains、自定义邮箱、CAPTCHA 和两条现有配置模拟后台编辑存量设置。",
      render: <AssistantPreloadedConfigDemo />,
      code: exampleSources["assistant-config-screen/preloaded-config"],
    },
  ],
})
