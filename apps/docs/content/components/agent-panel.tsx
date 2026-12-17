import { AgentPanelConversationDemo } from "@/components/examples/agent-panel/conversation"
import { AgentPanelEmptyDemo } from "@/components/examples/agent-panel/empty"
import { AgentPanelControlledDemo } from "@/components/examples/agent-panel/controlled"
import { AgentPanelInEditorShellDemo } from "@/components/examples/agent-panel/in-editor-shell"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "agent-panel",
  title: "Agent panel",
  description:
    "写作助手侧栏：48px 头部带新对话和关闭按钮，中间是可滚动的消息列表和空状态，底部是带附件按钮、提交状态和 Enter 发送的输入框。",
  group: "Blocks",
  examples: [
    {
      id: "conversation",
      title: "Conversation",
      description:
        "传入 messages 展示用户和助手气泡；发送后进入 pending 显示回复指示并锁定输入，附件、新对话和关闭都有状态反馈。",
      render: <AgentPanelConversationDemo />,
      code: exampleSources["agent-panel/conversation"],
    },
    {
      id: "empty",
      title: "Empty state",
      description:
        "没有消息时显示居中的空状态引导；直接输入第一条消息即可开始对话，头部仍保留新对话入口。",
      render: <AgentPanelEmptyDemo />,
      code: exampleSources["agent-panel/empty"],
    },
    {
      id: "controlled",
      title: "Controlled composer",
      description:
        "受控的 inputValue / onInputChange 配合 onSend 自行清空输入；外部同步显示草稿和最近发送内容。",
      render: <AgentPanelControlledDemo />,
      code: exampleSources["agent-panel/controlled"],
    },
  ],
  anatomy: `<AgentPanel
  title="Agent"
  messages={messages}
  inputValue={value}
  onInputChange={setValue}
  onSend={send}
  onAttach={attachFile}
  attachments={attachment}
  pending={pending}
  onNewChat={startNewChat}
  onClose={closePanel}
/>`,
  props: [
    {
      part: "AgentPanel",
      props: [
        {
          name: "messages",
          type: "AgentMessage[]",
          description:
            "消息列表。每项包含 id、role（user 或 assistant）、content 和可选 time。",
        },
        {
          name: "inputValue / defaultInputValue / onInputChange",
          type: "string / string / (value: string) => void",
          description: "受控或非受控的输入框值；切换时保留 onInputChange 回调。",
        },
        {
          name: "onSend",
          type: "(message: string) => void",
          description:
            "提交非空消息时触发；非受控模式下随后清空输入框。",
        },
        {
          name: "pending",
          type: "boolean",
          default: "false",
          description:
            "正在回复状态：显示打字指示，禁用输入框、附件和发送按钮。",
        },
        {
          name: "onAttach / attachments",
          type: "() => void / ReactNode",
          description:
            "附件按钮回调和附件展示插槽；没有 onAttach 时按钮禁用。",
        },
        {
          name: "onNewChat / onClose",
          type: "() => void",
          description:
            "头部新对话和关闭按钮回调；onClose 未传时不渲染关闭按钮。",
        },
        {
          name: "title / placeholder / emptyTitle / emptyDescription",
          type: "string",
          description: "面板标题、输入占位和空状态文案。",
        },
        {
          name: "submitLabel / attachLabel / newChatLabel / closeLabel / ariaLabel",
          type: "string",
          description: "按钮的 aria-label 和面板 aside 的可访问名称。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如 width、height、shrink。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Enter", action: "发送当前消息（不会换行）" },
    { keys: "Shift+Enter", action: "在输入框内换行" },
    { keys: "Tab", action: "在附件按钮、输入框和发送按钮之间移动焦点" },
  ],
  stylingHooks: [
    {
      name: 'data-slot="agent-panel"',
      description: "根 aside，默认宽 384px（w-96）。",
    },
    { name: 'data-slot="agent-header"', description: "48px 头部。" },
    {
      name: 'data-slot="agent-messages"',
      description: '可滚动消息区域，role="log"。',
    },
    {
      name: 'data-slot="agent-message"',
      description: "单条消息，带 data-role=user|assistant。",
    },
    {
      name: 'data-slot="agent-typing"',
      description: "pending 时的正在回复指示。",
    },
    { name: 'data-slot="agent-prompt"', description: "底部输入表单。" },
  ],
  classNameContract: [
    {
      part: "AgentPanel",
      accepts: "width, height, max-width, shrink",
      guidance:
        "只改侧栏外框布局。默认宽度 w-96（384px）和左边框由组件提供，嵌入其他容器时可用 className 覆盖宽度。",
    },
  ],
  accessibility: [
    "面板是带 aria-label 的 aside；消息区域使用 role=\"log\" 和 aria-live=\"polite\"。",
    "输入框有与 placeholder 一致的 aria-label；附件和发送按钮都使用 aria-label。",
    "pending 时显示 role=\"status\" 的正在思考指示，并禁用输入与提交，避免重复发送。",
    "onClose 按钮只在提供回调时渲染，避免出现无效控件。",
  ],
  gotchas: [
    "非受控模式提交后会清空输入框；受控模式请在 onSend 或 onInputChange 里自行清空 inputValue。",
    "Enter 会直接提交，Shift+Enter 才换行；输入法组合期间不会误触发提交。",
    "面板本身不包含外层容器阴影；放在 EditorShell 的 agentPanel 插槽时作为 flex 兄弟节点占满高度。",
  ],
  patterns: [
    {
      title: "Assistant in editor shell",
      description:
        "和 EditorShell 组合时，把面板放到 agentPanel 插槽并负责开关状态；关闭后通过顶栏 Ask agent 重新打开。",
      render: <AgentPanelInEditorShellDemo />,
      code: exampleSources["agent-panel/in-editor-shell"],
    },
  ],
})
