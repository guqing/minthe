import {
  EditorShellDemo,
  EditorShellMinimalDemo,
} from "@/components/examples/editor-shell-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "editor-shell",
  title: "Editor shell",
  description:
    "写作台整体画布：组合 Rail、FileTree、试用条、sticky 顶栏、可编辑页面标题和正文插槽；只使用语义 token，自动跟随明暗主题。",
  group: "Blocks",
  examples: [
    {
      id: "default",
      title: "Workspace editor",
      description:
        "顶栏包含 Ask agent、Search、Edited、Preview、Publish 和 More；标题可直接编辑，正文通过 body 或 children 传入。",
      render: <EditorShellDemo />,
      code: `<EditorShell
  title={title}
  onTitleChange={setTitle}
  previewActive={preview}
  onPreview={togglePreview}
  onAskAgent={openAgent}
  onSearch={openCommandPalette}
  onPublish={publish}
  onMoreAction={handleMore}
  body={<PageBody />}
/>`,
    },
    {
      id: "minimal",
      title: "Minimal canvas",
      description:
        "showTrialBar={false} 去掉试用条；sidebarProps 可以配置默认收起的侧栏。",
      render: <EditorShellMinimalDemo />,
      code: `<EditorShell
  defaultTitle="Quickstart"
  showTrialBar={false}
  editedLabel="Edited just now"
  sidebarProps={{ defaultOpen: false }}
  body={<p>Page content</p>}
/>`,
    },
  ],
  anatomy: `<EditorShell
  defaultTitle="Getting Started"
  onTitleChange={setTitle}
  onAskAgent={openAgent}
  onSearch={openSearch}
  onPreview={togglePreview}
  onPublish={publish}
  onMoreAction={handleMore}
  agentPanel={<AgentPanel onSend={send} />}
>
  <article>Page body</article>
</EditorShell>`,
  props: [
    {
      part: "EditorShell",
      props: [
        {
          name: "title / defaultTitle / onTitleChange",
          type: "string / string / (title: string) => void",
          description: "可编辑页面标题；传 title 为受控，否则用 defaultTitle 初始化内部状态。",
        },
        {
          name: "body / children",
          type: "ReactNode",
          description: "正文内容插槽，children 优先于 body。",
        },
        {
          name: "rail / sidebar",
          type: "ReactNode",
          description: "替换默认的 Rail 和 FileTree；传 null 或 false 可隐藏对应区域。",
        },
        {
          name: "sidebarProps",
          type: "FileTreeProps",
          description: "透传给默认 FileTree 的配置。",
        },
        {
          name: "trialBar / showTrialBar",
          type: "ReactNode | false / boolean",
          description: "自定义试用条、传 false 关闭，或保留默认 TrialBar。",
        },
        {
          name: "onAskAgent / onSearch / onPreview / onPublish / onMoreAction",
          type: "回调",
          description: "顶栏动作回调；onMoreAction 收到更多菜单项的 id。",
        },
        {
          name: "editedLabel / previewActive",
          type: "ReactNode / boolean",
          description: "Edited 状态文案和预览按钮的 aria-pressed 状态。",
        },
        {
          name: "moreItems",
          type: "EditorMoreItem[]",
          description: "更多菜单项，支持 icon、href、shortcut、disabled、danger、onSelect。",
        },
        {
          name: "agentPanel",
          type: "ReactNode",
          description: "右侧助手面板插槽，通常放 AgentPanel。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在顶栏按钮、标题和正文之间移动焦点" },
    { keys: "Enter", action: "提交可编辑标题并退出编辑" },
    { keys: "Enter / Space", action: "触发顶栏按钮或打开菜单" },
    { keys: "Escape", action: "关闭 More 菜单或试用条上的浮层" },
  ],
  stylingHooks: [
    { name: 'data-slot="editor-shell"', description: "根容器，h-dvh、bg-background。" },
    { name: 'data-slot="editor-topbar"', description: "sticky 顶栏，z-20。" },
    { name: 'data-slot="editor-title"', description: "contentEditable 页面标题。" },
    { name: 'data-slot="editor-body"', description: "正文插槽。" },
    { name: 'data-slot="editor-edited"', description: "Edited 状态文字。" },
  ],
  classNameContract: [
    {
      part: "EditorShell",
      accepts: "height, min-height, position, border, radius, overflow",
      guidance:
        "只改外框布局。内部 rail、sidebar、顶栏和正文间距由组件决定，明暗主题通过语义 token 自动切换。",
    },
  ],
  accessibility: [
    "页面标题是 role=\"textbox\" 的 contentEditable 标题，带 aria-label=\"Page title\"，Enter 会提交并失焦。",
    "顶栏图标按钮都有 aria-label；文字按钮在窄屏隐藏文字时仍保留 aria-label。",
    "More 菜单基于 Base UI Menu，支持键盘导航和 Escape 关闭。",
    "试用条是带 aria-label 的 region，里面保留完整可访问名称的按钮。",
  ],
  gotchas: [
    "EditorShell 默认高度是 h-dvh；放在文档或弹层预览里时，通过 className 覆盖高度并用父容器裁切。",
    "标题内容通过 onInput 持续回传；受控时请把 title 写回，避免标题和外部状态不一致。",
    "明暗主题切换依赖语义 token，不要为暗色额外加 dark: 颜色类。",
  ],
  patterns: [
    {
      title: "With assistant panel",
      description: "把 AgentPanel 传给 agentPanel；它作为 flex 兄弟节点固定在画布右侧。",
      code: `<EditorShell
  defaultTitle="Getting Started"
  agentPanel={
    <AgentPanel
      messages={messages}
      pending={pending}
      onSend={send}
      onClose={closeAgent}
    />
  }
>
  <PageBody />
</EditorShell>`,
    },
  ],
})
