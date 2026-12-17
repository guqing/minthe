import { CodeBlockPlayground } from "@/components/playgrounds/code-block"
import { CodeBlockBasicDemo } from "@/components/examples/code-block/basic"
import { CodeBlockTabsDemo } from "@/components/examples/code-block/tabs"
import { CodeBlockCollapseDemo } from "@/components/examples/code-block/collapse"
import { CodeBlockPlainDemo } from "@/components/examples/code-block/plain"
import { CodeBlockMultiFileExampleDemo } from "@/components/examples/code-block/multi-file-example"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "code-block",
  title: "Code block",
  description:
    "带标题栏、复制、换行、行标记、折叠、Tabs 和语言选择的代码托盘。Shiki 在客户端按需加载；SSR 或高亮失败时保留可读的纯 <pre> 回退。",
  group: "Components",
  playground: <CodeBlockPlayground />,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "只传 code 和 language，组件负责懒加载 Shiki 并在就绪前渲染纯文本；右上角提供语言选择、换行和复制按钮。",
      render: <CodeBlockBasicDemo />,
      code: exampleSources["code-block/basic"],
    },
    {
      id: "tabs",
      title: "Tabs and line marks",
      description:
        "tabs 渲染 Base UI Tabs；lineMarks 用 1-based 行号高亮；语言选择会覆盖当前激活 tab 的语言。",
      render: <CodeBlockTabsDemo />,
      code: exampleSources["code-block/tabs"],
    },
    {
      id: "collapse",
      title: "Collapsible file",
      description:
        "collapsible 与 maxLines 一起使用时，默认折叠超过阈值的代码，底部按钮可展开或收起全部行。",
      render: <CodeBlockCollapseDemo />,
      code: exampleSources["code-block/collapse"],
    },
    {
      id: "plain",
      title: "Plain fallback",
      description:
        "highlight={false} 时跳过 Shiki 导入，始终渲染纯 <pre>；复制和换行按钮仍然可用。",
      render: <CodeBlockPlainDemo />,
      code: exampleSources["code-block/plain"],
    },
  ],
  anatomy: `<CodeBlock
  title="example.tsx"
  language="tsx"
  code={source}
  lineMarks={[2]}
  collapsible
/>
// 结构：header（title / tabs / language / wrap / copy）
//     + body（highlighted 或纯 pre）+ footer（展开 / 收起）`,
  props: [
    {
      part: "CodeBlock",
      props: [
        {
          name: "code",
          type: "string",
          description: "单文件模式的原始代码，不需要预高亮 HTML。",
        },
        {
          name: "language",
          type: "string",
          default: '"text"',
          description: "Shiki 语言标识或别名（ts、tsx、js、bash、md 等）。",
        },
        {
          name: "title",
          type: "ReactNode",
          description: "标题栏左侧文件名或标题；未传时显示语言名。",
        },
        {
          name: "tabs",
          type: "{ id: string; label: string; code: string; language?: string }[]",
          description: "传入后渲染 Tabs，并隐藏 title；复制始终针对当前激活 tab。",
        },
        {
          name: "value / defaultValue / onValueChange",
          type: "string",
          description: "受控或非受控的当前 tab id。",
        },
        {
          name: "lineMarks",
          type: "number[]",
          description: "1-based 行号列表；高亮行加 accent 背景和 data-marked。",
        },
        {
          name: "wrap / defaultWrap / onWrapChange",
          type: "boolean",
          description: "行换行状态；可受控或让组件自己切换。",
        },
        {
          name: "collapsible / collapsed / defaultCollapsed / maxLines / onCollapsedChange",
          type: "boolean | number",
          description:
            "启用折叠；超过 maxLines（默认 12）时才出现展开按钮。",
        },
        {
          name: "languages",
          type: "string[]",
          description: "语言选择器的选项；传入后默认显示选择器。",
        },
        {
          name: "showLanguageSelect",
          type: "boolean",
          description: "显式显示或隐藏语言选择器。",
        },
        {
          name: "highlight",
          type: "boolean",
          default: "true",
          description: "设为 false 时跳过 Shiki 导入，始终渲染纯 <pre>。",
        },
        {
          name: "showCopy / showWrapToggle",
          type: "boolean",
          default: "true",
          description: "显示或隐藏复制和换行按钮。",
        },
        {
          name: "headerActions",
          type: "ReactNode",
          description: "追加到标题栏动作区的自定义内容。",
        },
        {
          name: "onCopy / onLanguageChange",
          type: "(value: string) => void",
          description: "复制成功回调和语言选择回调。",
        },
        {
          name: "aria-label",
          type: "string",
          description: "设置后根元素带 role=\"region\" 和该可访问名称。",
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
    { keys: "Tab", action: "在标题栏按钮、语言选择器和 Tabs 之间移动" },
    { keys: "Enter / Space", action: "触发复制、换行、折叠或切换 Tabs" },
    { keys: "← / →", action: "在 Tabs 的标签之间切换" },
  ],
  stylingHooks: [
    { name: 'data-slot="code-block"', description: "根元素，带 data-collapsed。" },
    { name: 'data-slot="code-block-header"', description: "标题栏容器。" },
    { name: 'data-slot="tabs-list" + data-component="code-block-tabs"', description: "tab 模式下的 Tabs 标签列表；保留 Tabs 自身的 data-slot。" },
    { name: 'data-slot="tabs-trigger" + data-component="code-block-tab"', description: "单个 tab 触发器。" },
    { name: 'data-slot="tabs-content" + data-component="code-block-panel"', description: "tab 内容面板。" },
    { name: 'data-slot="code-block-language-select"', description: "原生语言选择器。" },
    { name: 'data-slot="code-block-wrap"', description: "换行按钮包装；内部 button 带 aria-pressed 和 data-wrap。" },
    { name: 'data-slot="code-block-copy"', description: "复制按钮包装；内部 button 带 data-copy-state。" },
    { name: 'data-slot="code-block-highlighted"', description: "Shiki 输出的高亮 HTML 容器。" },
    { name: 'data-slot="code-block-pre"', description: "纯 <pre> 回退。" },
    { name: 'data-slot="code-block-line"', description: "回退模式下的行，带 data-line 和 data-marked。" },
    { name: 'data-slot="code-block-body"', description: "内容容器，折叠时带 data-collapsed。" },
    { name: 'data-slot="code-block-footer"', description: "展开 / 收起按钮所在底栏。" },
    { name: 'data-slot="code-block-collapse"', description: "展开 / 收起按钮包装；内部 button 带 aria-expanded。" },
    { name: ".minthe-code-line-marked", description: "Shiki 高亮模式下的行标记类。" },
    { name: 'data-component="code-block"', description: "组件级选择器。" },
  ],
  classNameContract: [
    {
      part: "CodeBlock",
      accepts: "width, max-w-*, margin, position, grid placement",
      guidance:
        "只改外部布局。圆角、边框、背景、字号和语法配色由组件和语义 token 决定。",
    },
  ],
  accessibility: [
    "复制和换行按钮都有稳定的 aria-label，并在复制后切换为 Copied；状态变化同时通过可访问名称暴露。",
    "语言选择是原生 select，带 aria-label=\"Language\"；Tabs 复用 Base UI Tabs 的键盘行为。",
    "Shiki 加载前和失败后都渲染真实 <pre><code> 文本，屏幕阅读器和 SSR 始终能读到源码。",
    "行标记只做视觉强调，不要让行号成为理解代码的唯一方式。",
  ],
  gotchas: [
    "Shiki 在 useEffect 中动态 import；首屏和 SSR 看到的是纯 <pre>，随后替换为高亮版本，不要依赖服务端高亮 HTML。",
    "只内置了常用语言加载器（ts/tsx/js/jsx/python/bash/shell/json/css/html/markdown/sql/yaml）；其他语言或 text 会保持纯文本回退。",
    "复制按钮复制的是原始 code 字符串，不是 DOM 文本，所以行标记和折叠不会影响复制结果。",
    "tabs 模式下 title 不显示；每个 tab 可以有自己的 language，语言选择会覆盖当前 tab。",
    "不要用 className 改背景色、字体或边框；语法配色通过主题 token 映射。",
  ],
  patterns: [
    {
      title: "Multi-file example",
      description:
        "一页里需要展示多个相关文件时用 tabs；标题栏保持简短的文件名，而不是完整路径。",
      render: <CodeBlockMultiFileExampleDemo />,
      code: exampleSources["code-block/multi-file-example"],
    },
  ],
})
