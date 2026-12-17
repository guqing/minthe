import { QuoteDefaultDemo } from "@/components/examples/quote/default"
import { QuoteVariantsDemo } from "@/components/examples/quote/variants"
import { QuoteCiteDemo } from "@/components/examples/quote/cite"
import { QuoteCitedTestimonialDemo } from "@/components/examples/quote/cited-testimonial"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "quote",
  title: "Quote",
  description:
    "带可选署名的引用块，提供竖线 rule、卡片 card 和花饰 ornament 三种变体，使用语义 figure / blockquote / figcaption 结构。",
  group: "Components",
  examples: [
    {
      id: "default",
      title: "Default quote",
      description:
        "默认 rule 变体适合文档正文；attribution 自动加破折号并渲染在 figcaption 中。",
      render: <QuoteDefaultDemo />,
      code: exampleSources["quote/default"],
    },
    {
      id: "variants",
      title: "Variants",
      description:
        "rule 适合文档正文，card 适合作为独立证言，ornament 适合长引文并带装饰引号。",
      render: <QuoteVariantsDemo />,
      code: exampleSources["quote/variants"],
    },
    {
      id: "cite",
      title: "Source URL",
      description:
        "cite 会写到 blockquote 的 cite 属性，供机器识别来源；可见署名仍放在 attribution。",
      render: <QuoteCiteDemo />,
      code: exampleSources["quote/cite"],
    },
  ],
  anatomy: `<Quote variant="rule" attribution="Ada Lovelace">
  Documentation is part of the product.
</Quote>`,
  props: [
    {
      part: "Quote",
      props: [
        {
          name: "variant",
          type: '"rule" | "card" | "ornament"',
          default: '"rule"',
          description: "引用块样式：左侧竖线、卡片或花饰引号。",
        },
        {
          name: "attribution",
          type: "ReactNode",
          description: "可选署名，渲染在 figcaption 中并带破折号。",
        },
        {
          name: "cite",
          type: "string",
          description: "引用来源 URL，写到 blockquote 的 cite 属性。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "引用正文。",
        },
      ],
    },
  ],
  keys: [{ keys: "—", action: "无键盘交互，按文档顺序阅读" }],
  stylingHooks: [
    { name: 'data-slot="quote"', description: "figure 根元素。" },
    { name: 'data-variant="..."', description: "当前变体。" },
    { name: 'data-slot="quote-content"', description: "blockquote 正文。" },
    { name: 'data-slot="quote-attribution"', description: "figcaption 署名。" },
    { name: 'data-slot="quote-mark"', description: "ornament 变体的装饰引号，aria-hidden。" },
  ],
  classNameContract: [
    {
      part: "Quote",
      accepts: "width, max-width, margin, placement",
      guidance: "只改布局。边框、背景、圆角和内边距由 variant 决定。",
    },
  ],
  accessibility: [
    "使用原生 figure > blockquote + figcaption，读屏器能识别引用和署名关系。",
    "cite 属性只在提供来源 URL 时传入；它不是可见文字。",
    "ornament 的引号标记带 aria-hidden，避免读屏器朗读装饰字符。",
  ],
  gotchas: [
    "attribution 会自动加 “— ” 前缀，不要再手动拼接破折号。",
    "ornament 变体通过绝对定位放置引号，正文要足够长或加 width，避免和引号重叠。",
    "Quote 只负责引文展示，不包含作者头像或交互；需要复杂卡片请用 Card 组合。",
  ],
  patterns: [
    {
      title: "Cited testimonial",
      description: "卡片变体适合在落地页展示用户证言，并保留来源 URL。",
      render: <QuoteCitedTestimonialDemo />,
      code: exampleSources["quote/cited-testimonial"],
    },
  ],
})
