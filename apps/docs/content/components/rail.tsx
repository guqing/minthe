import { RailDefaultDemo } from "@/components/examples/rail/default"
import { RailCustomItemsDemo } from "@/components/examples/rail/custom-items"
import { RailProjectPanelDemo } from "@/components/examples/rail/project-panel"
import { RailWorkspaceShellDemo } from "@/components/examples/rail/workspace-shell"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "rail",
  title: "Rail",
  description:
    "写作台左侧 56px 图标栏，基于 Button、Tooltip 和 Menu：主导航、次要导航、项目菜单、帮助菜单和个人菜单都在一条轨道里完成。",
  group: "Blocks",
  examples: [
    {
      id: "default",
      title: "Workspace rail",
      description:
        "默认包含首页、写作、自动驾驶、助手、分析五个主入口，MCP 和设置作为次要入口；项目菜单、主题切换和底部菜单的状态都在画布上反馈。",
      render: <RailDefaultDemo />,
      code: exampleSources["rail/default"],
    },
    {
      id: "custom-items",
      title: "Custom items",
      description:
        "通过 items / secondaryItems / footerItems 替换默认入口；搜索、项目、帮助和个人菜单保留，主题仍可在个人菜单里切换。",
      render: <RailCustomItemsDemo />,
      code: exampleSources["rail/custom-items"],
    },
    {
      id: "project-panel",
      title: "Project switcher",
      description:
        "受控的 activeProjectId 与 onProjectSelect 配合，切换项目后画布同步显示当前项目；projectActions 可补充创建项目等动作。",
      render: <RailProjectPanelDemo />,
      code: exampleSources["rail/project-panel"],
    },
  ],
  anatomy: `<Rail
  activeId="write"
  projects={[{ id: "docs", name: "Docs" }]}
  activeProjectId={projectId}
  onProjectSelect={setProjectId}
  onSelect={(item) => setActiveId(item.id)}
  theme={theme}
  onThemeChange={setTheme}
  onSearch={openSearch}
  onShortcuts={openShortcuts}
  onSignOut={signOut}
/>`,
  props: [
    {
      part: "Rail",
      props: [
        {
          name: "items / secondaryItems / footerItems",
          type: "RailLinkItem[]",
          description:
            "主导航、次要导航和底部导航项。每项包含 id、label、icon，可选 href、active、onSelect。",
        },
        {
          name: "activeId",
          type: "string",
          description: "当前激活项的 id；单项的 active 字段优先级更高。",
        },
        {
          name: "onSelect",
          type: "(item: RailLinkItem) => void",
          description:
            "点击任何导航项时触发，同时保留单项自己的 onSelect。",
        },
        {
          name: "projects / activeProjectId / onProjectSelect",
          type: "RailProject[] / string / (projectId: string) => void",
          description:
            "项目菜单里的项目列表与选择回调；每项包含 id、name 和可选 mark。",
        },
        {
          name: "organizationName / activeProjectId",
          type: "string / string",
          description: "项目菜单里的组织名，以及受控的当前项目 id。",
        },
        {
          name: "projectActions / helpItems / profileItems",
          type: "RailMenuItem[]",
          description:
            "菜单里的动作项，支持 icon、href、shortcut、disabled、danger 和 onSelect。",
        },
        {
          name: "theme / defaultTheme / onThemeChange",
          type: '"light" | "dark"',
          description:
            "个人菜单里的主题单选项；受控传 theme，非受控传 defaultTheme。",
        },
        {
          name: "onSearch / onShortcuts / onSignOut",
          type: "() => void",
          description:
            "搜索按钮、帮助菜单快捷键项和退出登录的回调。",
        },
        {
          name: "searchLabel / profileLabel / helpLabel / projectLabel / ariaLabel",
          type: "string",
          description:
            "图标按钮的 aria-label、Tooltip 文案和 nav 的可访问名称。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 height、position、shrink。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab / Shift+Tab", action: "在图标按钮之间移动焦点" },
    { keys: "Enter / Space", action: "打开链接或菜单" },
    { keys: "方向键", action: "在打开的菜单内移动高亮项" },
    { keys: "Escape", action: "关闭菜单并把焦点还给触发按钮" },
  ],
  stylingHooks: [
    { name: 'data-slot="rail"', description: "56px 根元素，使用 bg-rail。" },
    { name: 'data-component="rail"', description: "块级选择器。" },
    {
      name: 'aria-current="page"',
      description: "当前激活的导航项，叠加 bg-accent 与前景色。",
    },
    { name: "data-highlighted", description: "Menu 当前高亮项。" },
  ],
  classNameContract: [
    {
      part: "Rail",
      accepts: "height, position, margin, shrink",
      guidance:
        "只改布局和容器尺寸。宽度固定 w-14（56px），背景、圆角和内边距由组件决定。",
    },
  ],
  accessibility: [
    "所有图标按钮都有 aria-label，并用 Tooltip 提示名称；导航项激活时设置 aria-current=\"page\"。",
    "项目、帮助和个人菜单基于 Base UI Menu，支持方向键、Escape 和焦点归还。",
    "搜索按钮是普通按钮，不伪装成链接；导航项有 href 时渲染为锚点。",
    "主题切换使用 menuitemradio，当前主题由 aria-checked 表达。",
  ],
  gotchas: [
    "Rail 占 56px 宽并依赖父容器高度，单独使用时请给容器明确高度（例如 h-dvh 或演示里的 h-[480px]）。",
    "不要用 Rail 承载主要表单操作；它只放导航和菜单入口。",
    "项目菜单的选中值由 MenuRadioGroup 管理，传入 activeProjectId 时请同步更新 onProjectSelect。",
  ],
  patterns: [
    {
      title: "Workspace shell",
      description:
        "把 Rail 放在工作区第一列，宽度由组件固定，画布占满剩余空间；导航和搜索事件由外层状态反馈。",
      render: <RailWorkspaceShellDemo />,
      code: exampleSources["rail/workspace-shell"],
    },
  ],
})
