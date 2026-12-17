import { McpConfigScreenDemo } from "@/components/examples/mcp-config-screen/configure"
import { McpCredentialsDemo } from "@/components/examples/mcp-config-screen/credentials"
import { McpCredentialsEmptyStateDemo } from "@/components/examples/mcp-config-screen/credentials-empty"
import { McpConnectClientDemo } from "@/components/examples/mcp-config-screen/connect-client"
import { McpCredentialsPageDemo } from "@/components/examples/mcp-config-screen/credentials-empty-page"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "mcp-config-screen",
  title: "MCP config",
  description:
    "MCP 配置页组合块：Connect 客户端选择（Claude、ChatGPT、Cursor、Others）、Install connector、可复制的安装命令、Publishing 开关、Redirect URIs 域名列表，以及 Credentials 页的凭证空状态。",
  group: "Blocks",
  examples: [
    {
      id: "configure",
      title: "Configure MCP",
      description:
        "客户端选择使用 Tabs（tablist / tab / tabpanel）。Claude 与 ChatGPT 显示 Install connector 按钮；切换页面、客户端、安装连接器、Publishing 和添加域名的回调都显示在状态行。",
      render: <McpConfigScreenDemo />,
      code: exampleSources["mcp-config-screen/configure"],
    },
    {
      id: "credentials",
      title: "Credentials",
      description:
        "侧栏 Access 分组下的 Credentials 进入凭证页；默认显示 0 active credentials 和 No credentials yet 空状态，点击 Create credential 会追加一条仅展示一次的凭证并触发回调。",
      render: <McpCredentialsDemo />,
      code: exampleSources["mcp-config-screen/credentials"],
    },
    {
      id: "credentials-empty",
      title: "Credentials empty state",
      description:
        "独立使用 McpCredentialsEmptyState，可覆盖 title 和 description；切换分段按钮查看默认与只读网关文案。",
      render: <McpCredentialsEmptyStateDemo />,
      code: exampleSources["mcp-config-screen/credentials-empty"],
    },
  ],
  anatomy: `<McpConfigScreen>
  <aside aria-label="MCP">
    <nav aria-label="MCP pages">
      <button aria-current="page">Configure</button>
      <button>Credentials</button>
    </nav>
  </aside>
  <main>
    <Tabs value={client} onValueChange={setClient}>
      <TabsList aria-label="MCP client">
        <TabsTrigger value="claude">Claude</TabsTrigger>
        <TabsTrigger value="chatgpt">ChatGPT</TabsTrigger>
        <TabsTrigger value="cursor">Cursor</TabsTrigger>
        <TabsTrigger value="others">Others</TabsTrigger>
      </TabsList>
      <TabsContent value="claude">...</TabsContent>
    </Tabs>
    <McpCredentialsEmptyState />
  </main>
</McpConfigScreen>`,
  props: [
    {
      part: "McpConfigScreen",
      props: [
        {
          name: "defaultPage / page",
          type: '"configure" | "credentials"',
          default: '"configure"',
          description: "受控或非受控的当前页面。",
        },
        {
          name: "onPageChange",
          type: "(page: McpPage) => void",
          description: "侧栏切换 Configure / Credentials 时触发。",
        },
        {
          name: "defaultClient / onClientChange",
          type: '"claude" | "chatgpt" | "cursor" | "others"',
          default: '"claude"',
          description: "Connect 客户端 Tab 的初始值与切换回调。",
        },
        {
          name: "defaultPublish / onPublishChange",
          type: "boolean",
          default: "false",
          description: "Publishing 开关状态与回调。",
        },
        {
          name: "defaultDomains / onAddDomain",
          type: "string[] / (domain: string) => void",
          description: "Allowed domains 初始列表与添加回调。",
        },
        {
          name: "serverUrl",
          type: "string",
          default: '"https://mcp.mintlify.com"',
          description: "用于生成各客户端命令与 Server URL 的 MCP 端点。",
        },
        {
          name: "onInstallConnector",
          type: "(client: McpClientId) => void",
          description: "点击 Install connector 时触发并传入当前客户端。",
        },
        {
          name: "onCreateCredential",
          type: "(credential: { name: string }) => void",
          description: "点击 Create credential 时触发，组件会追加一条本地凭证记录。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类。",
        },
      ],
    },
    {
      part: "McpCredentialsEmptyState",
      props: [
        {
          name: "title",
          type: "ReactNode",
          default: '"No credentials yet"',
          description: "空状态标题。",
        },
        {
          name: "description",
          type: "ReactNode",
          default: '"Create one to give an agent or gateway access."',
          description: "空状态说明。",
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
    { keys: "Tab / Shift+Tab", action: "在侧栏、客户端 Tab、按钮和输入框之间移动" },
    {
      keys: "Arrow Left / Arrow Right",
      action: "在客户端 Tab 之间切换并加载对应 tabpanel",
    },
    {
      keys: "Enter / Space",
      action: "切换页面与 Tab、安装连接器、复制命令、切换开关、添加域名",
    },
  ],
  stylingHooks: [
    { name: 'data-slot="mcp-config-screen"', description: "根元素。" },
    { name: 'data-slot="mcp-rail"', description: "56px 装饰性 rail。" },
    {
      name: 'data-slot="mcp-sidebar" / "mcp-nav-item"',
      description: '280px 侧栏与 32px 导航行；当前项带 aria-current="page"。',
    },
    {
      name: 'data-slot="mcp-command"',
      description: "等宽字体的安装命令或 Server URL。",
    },
    {
      name: 'data-slot="mcp-credentials-empty-state"',
      description: '凭证空状态，role="status"。',
    },
    {
      name: 'data-component="mcp-config-screen"',
      description: "根组件级选择器。",
    },
  ],
  classNameContract: [
    {
      part: "McpConfigScreen",
      accepts: "height, min-h-*, max-h-*, width, max-w-*, margin, placement",
      guidance: "只改整体尺寸；侧栏宽度、内容最大宽度和滚动由组件决定。",
    },
    {
      part: "McpCredentialsEmptyState",
      accepts: "margin, padding, placement",
      guidance: "不要改图标容器和文字样式。",
    },
  ],
  accessibility: [
    '侧栏是 aside aria-label="MCP"，页面导航是 nav aria-label="MCP pages"，当前页面设置 aria-current="page"。',
    '客户端选择使用 Tabs：tablist 有 aria-label="MCP client"，每个触发器是 tab，内容区是 tabpanel，支持方向键切换。',
    '复制按钮通过 aria-label="Copy command for <Client>" 区分客户端，复制结果通过 role="status" 宣告 Copied。',
    "Install connector 点击后通过 sr-only 的 role=\"status\" 宣告安装已打开，并回调 onInstallConnector。",
    'Credentials 页标题使用 h1，凭证数量文本（N active credential(s)）随列表更新，空状态是 role="status"。',
  ],
  gotchas: [
    "Copy command 通过 navigator.clipboard?.writeText 写入剪贴板，在没有剪贴板权限的环境里会静默忽略但仍显示 Copied 状态。",
    "切换客户端 Tab 会重置 Copied 状态；复制状态只对当前客户端有效。",
    "Add domain 在输入为空或域名字符串已存在时不会追加；添加后会清空输入框。",
    "Install connector 只对 Claude 与 ChatGPT 显示，Cursor 和 Others 只显示命令或 Server URL。",
    "Create credential 创建的是本地演示凭证（secret 固定带 shown_once 后缀），真实密钥生成应由 onCreateCredential 的服务端流程负责。",
    "defaultPage 非受控时点击侧栏会更新内部页面；传 page 时请在 onPageChange 中更新受控值。",
  ],
  patterns: [
    {
      title: "Connect a client",
      description:
        "默认 Claude 客户端展示官方连接器和 Claude Code 命令；点击 Install connector 触发回调并显示在状态行。",
      render: <McpConnectClientDemo />,
      code: exampleSources["mcp-config-screen/connect-client"],
    },
    {
      title: "Credentials empty state",
      description: "直接落在凭证页，展示 Create credential 与空状态文案。",
      render: <McpCredentialsPageDemo />,
      code: exampleSources["mcp-config-screen/credentials-empty-page"],
    },
  ],
})
