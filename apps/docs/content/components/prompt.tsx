import { PromptDefaultDemo } from "@/components/examples/prompt/default"
import { PromptTargetsDemo } from "@/components/examples/prompt/targets"
import { PromptNoTargetsDemo } from "@/components/examples/prompt/no-targets"
import { PromptCustomActionDemo } from "@/components/examples/prompt/custom-action"
import { PromptTrimTargetsByWorkflowDemo } from "@/components/examples/prompt/trim-targets-by-workflow"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "prompt",
  title: "Prompt",
  description:
    "AI prompt 卡片：标题、四行截断的正文、复制按钮，以及一键打开 Claude、ChatGPT 或 Cursor 的链接。",
  group: "Content",
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "正文视觉上截断到四行，但完整 prompt 仍在 DOM 中，复制和跳转都使用完整文本。",
      render: <PromptDefaultDemo />,
      code: exampleSources["prompt/default"],
    },
    {
      id: "targets",
      title: "Target subset",
      description:
        "用 targets 控制打开的入口；只传需要的助手或编辑器，顺序即渲染顺序。",
      render: <PromptTargetsDemo />,
      code: exampleSources["prompt/targets"],
    },
    {
      id: "no-targets",
      title: "Copy only",
      description:
        "targets 传空数组时不渲染 Open in 区域，只保留复制按钮。",
      render: <PromptNoTargetsDemo />,
      code: exampleSources["prompt/no-targets"],
    },
    {
      id: "custom-action",
      title: "Custom action",
      description:
        "actions 追加到标题栏右侧、复制按钮之前；演示用一个轻量按钮在两个 prompt 之间切换。",
      render: <PromptCustomActionDemo />,
      code: exampleSources["prompt/custom-action"],
    },
  ],
  anatomy: `<Prompt
  title="Rewrite the intro paragraph"
  description="Short helper text"
  prompt={promptText}
  targets={["claude", "chatgpt", "cursor"]}
/>`,
  props: [
    {
      part: "Prompt",
      props: [
        {
          name: "title",
          type: "string",
          description: "必填。卡片标题，渲染为 h3。",
        },
        {
          name: "prompt",
          type: "string",
          description: "必填。完整 prompt 文本；复制和打开链接都基于它。",
        },
        {
          name: "description",
          type: "string",
          description: "标题下方的说明文字。",
        },
        {
          name: "targets",
          type: '("claude" | "chatgpt" | "cursor")[]',
          default: '["claude", "chatgpt", "cursor"]',
          description: "底部显示的打开入口及顺序。",
        },
        {
          name: "actions",
          type: "ReactNode",
          description: "追加到标题栏右侧操作区、复制按钮之前的内容。",
        },
        {
          name: "onCopy",
          type: "(prompt: string) => void",
          description: "复制成功后的回调。",
        },
        {
          name: "className",
          type: "string",
          description: "只用于外层布局。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "在复制按钮和打开目标链接之间移动" },
    { keys: "Enter / Space", action: "触发复制或打开对应助手链接" },
  ],
  stylingHooks: [
    { name: 'data-slot="prompt"', description: "根 article 卡片。" },
    { name: 'data-slot="prompt-header"', description: "标题和操作区。" },
    { name: 'data-slot="prompt-title"', description: "h3 标题。" },
    { name: 'data-slot="prompt-description"', description: "可选说明。" },
    { name: 'data-slot="prompt-actions"', description: "标题栏右侧操作区。" },
    { name: 'data-slot="prompt-copy"', description: "复制按钮包装；内部 button 带 data-copy-state。" },
    { name: 'data-slot="prompt-body"', description: "正文容器。" },
    { name: 'data-slot="prompt-text"', description: "四行截断的 prompt 文本。" },
    { name: 'data-slot="prompt-footer"', description: "Open in 链接区。" },
    { name: 'data-slot="prompt-open"', description: "单个打开链接，带 data-target。" },
    { name: 'data-component="prompt"', description: "组件级选择器。" },
  ],
  classNameContract: [
    {
      part: "Prompt",
      accepts: "width, max-w-*, margin, position, grid placement",
      guidance:
        "只控制卡片占位。卡片内边距、背景、圆角、截断行数和链接样式由组件和 token 固定。",
    },
  ],
  accessibility: [
    "卡片使用 <article>，标题是 h3，复制按钮的可访问名称在 Copy prompt / Copied / Copy failed 之间切换。",
    "line-clamp-4 只是视觉截断，完整 prompt 文本仍在 DOM 中，读屏可以读取全部内容。",
    "打开链接使用真实 <a href>，带 aria-label=\"Open in Claude\" 等稳定名称、target=\"_blank\" 和 rel=\"noopener noreferrer\"。",
    "prompt 在链接里经过 encodeURIComponent 编码，换行和特殊字符不会破坏 URL。",
  ],
  gotchas: [
    "Cursor 使用 cursor:// deeplink；未安装 Cursor 或浏览器拦截自定义协议时可能无法打开，不要把它作为唯一入口。",
    "line-clamp-4 不改变复制内容；如果需要在 UI 里展示全部文本，请自行在卡片外展开，而不是拉长卡片。",
    "targets 传空数组时不渲染 Open in 区域，只保留复制按钮。",
    "actions 只适合放少量轻量操作；不要在里面再放第二个 Copy 按钮。",
  ],
  patterns: [
    {
      title: "Trim targets by workflow",
      description: "只需要 Claude 和 ChatGPT 时用 targets 去掉不用的入口，减少视觉噪声。",
      render: <PromptTrimTargetsByWorkflowDemo />,
      code: exampleSources["prompt/trim-targets-by-workflow"],
    },
  ],
})
