import { HighlightDefaultDemo } from "@/components/examples/highlight/default"
import { HighlightVariantsDemo } from "@/components/examples/highlight/variants"
import { HighlightInlineDemo } from "@/components/examples/highlight/inline"
import { HighlightChangelogEmphasisDemo } from "@/components/examples/highlight/changelog-emphasis"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "highlight",
  title: "Highlight",
  description:
    "行内 <mark> 高亮，用 color 控制文字色、background 控制背景，支持六种语义色和透明背景选项。",
  group: "Components",
  examples: [
    {
      id: "default",
      title: "Default highlight",
      description:
        "默认是前景色文字加 15% brand 背景，适合标记一个关键短语。",
      render: <HighlightDefaultDemo />,
      code: exampleSources["highlight/default"],
    },
    {
      id: "variants",
      title: "Color and background",
      description:
        "color 与 background 独立组合；语义组合（brand、destructive、success、warning、info）自带匹配的 surface 背景，muted 只改背景。",
      render: <HighlightVariantsDemo />,
      code: exampleSources["highlight/variants"],
    },
    {
      id: "inline",
      title: "Inline text",
      description:
        "background=\"none\" 只改变文字颜色，不额外添加背景，适合 running text 里的轻量强调。",
      render: <HighlightInlineDemo />,
      code: exampleSources["highlight/inline"],
    },
  ],
  anatomy: `<Highlight color="brand" background="brand">
  marked text
</Highlight>`,
  props: [
    {
      part: "Highlight",
      props: [
        {
          name: "color",
          type: '"default" | "brand" | "destructive" | "success" | "warning" | "info"',
          default: '"default"',
          description: "文字颜色，default 使用前景色。",
        },
        {
          name: "background",
          type: '"default" | "none" | "muted" | "brand" | "destructive" | "success" | "warning" | "info"',
          default: '"default"',
          description: "背景色；none 为透明，default 是 15% brand。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "被高亮的行内内容。",
        },
      ],
    },
  ],
  keys: [{ keys: "—", action: "无键盘交互，随文本流阅读" }],
  stylingHooks: [
    { name: 'data-slot="highlight"', description: "mark 根元素。" },
    { name: 'data-color="..."', description: "当前文字色。" },
    { name: 'data-background="..."', description: "当前背景变体。" },
    { name: "box-decoration-break: clone", description: "多行折行时每行保留圆角和内边距。" },
  ],
  classNameContract: [
    {
      part: "Highlight",
      accepts: "margin, inline layout",
      guidance: "只改布局。颜色和背景只能走 color / background，不要用文本色类覆盖。",
    },
  ],
  accessibility: [
    "<mark> 会把内容标记为高亮，读屏器可按语义识别；不要用它代替标题或强调标签。",
    "不要只靠高亮颜色表达关键信息，文字本身要说明含义。",
    "颜色对比度遵循 Mentha token；自定义组合时避免低对比度的文字和背景。",
  ],
  gotchas: [
    "背景变体只提供语义 surface；没有任意颜色入口，需要自定义色时用 style 或扩展 token。",
    "默认背景是 15% brand，不是浏览器默认的黄色；不要叠 text-* 类覆盖 color。",
    "Highlight 只是行内文本样式，不提供链接行为；需要链接请用链接组件包裹。",
  ],
  patterns: [
    {
      title: "Changelog emphasis",
      description: "在变更说明里用破坏性高亮标出需要用户处理的地方。",
      render: <HighlightChangelogEmphasisDemo />,
      code: exampleSources["highlight/changelog-emphasis"],
    },
  ],
})
