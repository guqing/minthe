import { FormulaInlineDemo } from "@/components/examples/formula/inline"
import { FormulaBlockDemo } from "@/components/examples/formula/block"
import { FormulaFallbackDemo } from "@/components/examples/formula/fallback"
import { FormulaLabeledFormulaCardDemo } from "@/components/examples/formula/labeled-formula-card"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "formula",
  title: "Formula",
  description:
    "行内数学公式和块级公式卡片。KaTeX 懒加载；加载中或 TeX 解析失败时回退到可读的原始源码。",
  group: "Components",
  examples: [
    {
      id: "inline",
      title: "Inline",
      description:
        "FormulaInline 嵌入段落，保持基线对齐；行内公式不会产生块级外边距。",
      render: <FormulaInlineDemo />,
      code: exampleSources["formula/inline"],
    },
    {
      id: "block",
      title: "Block card",
      description:
        "FormulaBlock 渲染为卡片，公式居中、可横向滚动；label 可选，用于说明公式含义。",
      render: <FormulaBlockDemo />,
      code: exampleSources["formula/block"],
    },
    {
      id: "fallback",
      title: "Parse fallback",
      description:
        "无法解析的 TeX 不会抛出到页面；卡片保留原始源码并标记 data-state=\"error\"。",
      render: <FormulaFallbackDemo />,
      code: exampleSources["formula/fallback"],
    },
  ],
  anatomy: `<FormulaBlock label="Gaussian integral">
  {"\\\\int_{-\\\\infty}^{\\\\infty} e^{-x^2}\\\\,dx = \\\\sqrt{\\\\pi}"}
</FormulaBlock>`,
  props: [
    {
      part: "Formula / FormulaInline / FormulaBlock",
      props: [
        {
          name: "children / tex",
          type: "string",
          description: "TeX 源码；tex 优先于 children。",
        },
        {
          name: "variant",
          type: '"inline" | "block"',
          default: '"inline"',
          description: "inline 渲染在文本行内；block 渲染为卡片。",
        },
        {
          name: "label",
          type: "ReactNode",
          description: "仅 block：卡片顶部的说明文字。",
        },
        {
          name: "ariaLabel",
          type: "string",
          description: "可访问名称；默认使用 TeX 源码。",
        },
        {
          name: "id",
          type: "string",
          description: "根元素 id，便于标题或引用通过 aria-describedby 关联。",
        },
        {
          name: "fallbackClassName",
          type: "string",
          description: "加载中或失败时源码回退元素的 className。",
        },
        {
          name: "onError",
          type: "(error: unknown) => void",
          description: "KaTeX 解析失败时回调，便于记录日志。",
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
    {
      keys: "Tab",
      action: "公式本身不进入焦点顺序；公式内的链接或交互元素可聚焦。",
    },
  ],
  stylingHooks: [
    { name: 'data-slot="formula"', description: "根元素，带 data-variant 和 data-state。" },
    { name: 'data-slot="formula-card"', description: "block 模式的卡片容器。" },
    { name: 'data-slot="formula-label"', description: "block 模式说明文字。" },
    { name: 'data-slot="formula-body"', description: "block 模式公式区域。" },
    { name: 'data-slot="formula-content"', description: "KaTeX 渲染结果包装。" },
    { name: 'data-slot="formula-fallback"', description: "加载中或失败时的源码回退。" },
    { name: ".katex / .katex-display", description: "KaTeX 自带类，块级公式间距已归零。" },
    { name: 'data-component="formula"', description: "组件级选择器。" },
  ],
  classNameContract: [
    {
      part: "Formula / FormulaBlock",
      accepts: "width, max-w-*, margin, position, grid placement",
      guidance:
        "只控制外层布局。公式字号、颜色、卡片边框和 padding 由组件和 KaTeX 样式负责。",
    },
  ],
  accessibility: [
    "KaTeX 默认同时输出 HTML 和 MathML（不传 output: \"html\"），屏幕阅读器可以读取公式结构；行内渲染完成后根元素带 role=\"math\" 和 aria-label，未传 ariaLabel 时使用 TeX 源码。",
    "行内回退使用 <code> 保留 TeX 源码，块级回退使用 <pre>，不会出现空白公式。",
    "块级公式区域带 role=\"math\" 和 aria-label，横向溢出时容器可滚动。",
  ],
  gotchas: [
    "KaTeX 在客户端动态 import；SSR 和首帧显示源码回退，随后替换为渲染结果，不要依赖服务端已经渲染好。",
    "组件本身不导入 KaTeX 样式；消费方需要在应用入口导入一次 katex/dist/katex.min.css（docs 在 apps/docs/app/globals.css 中导入）。",
    "TeX 语法错误时默认 throwOnError: true，由组件捕获并回退；不要在调用方自己再包 try/catch。",
    "块级公式不要放进 <p> 里；inline 模式返回 span，block 模式返回 div。",
  ],
  patterns: [
    {
      title: "Labeled formula card",
      description: "在技术文档里用 label 说明公式用途，正文里保持行内公式简短。",
      render: <FormulaLabeledFormulaCardDemo />,
      code: exampleSources["formula/labeled-formula-card"],
    },
  ],
})
