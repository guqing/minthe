import {
  LinkDemo,
  LinkExternalDemo,
  LinkInlineDemo,
} from "@/components/examples/link-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "link",
  title: "Link",
  description:
    "15px 正文链接：固定 1px 下划线、可选的左右图标，以及 external 模式下的新窗口属性和外链图标。",
  group: "Navigation",
  examples: [
    {
      id: "default",
      title: "Default",
      description:
        "默认渲染原生 <a>；iconLeft 和 iconRight 分别放在文字两侧，图标统一 16px 并继承 icon 色。",
      render: <LinkDemo />,
      code: `<Link href="/docs/getting-started">Read the quickstart</Link>
<Link href="/docs/api" iconLeft={<BookOpen />}>API reference</Link>
<Link href="https://example.com" external iconRight={<ArrowUpRight />}>
  External guide
</Link>
<Link href="mailto:hello@example.com" iconLeft={<Mail />}>Email support</Link>`,
    },
    {
      id: "external",
      title: "External",
      description:
        "external 会设置 target=\"_blank\" 和 rel=\"noopener noreferrer\"；没有显式 iconRight 时自动补外链图标。",
      render: <LinkExternalDemo />,
      code: `<Link href="https://example.com" external>
  opens in a new tab
</Link>`,
    },
    {
      id: "inline",
      title: "Inline",
      description:
        "放在段落里时保持 15px 字号和基线对齐；下划线颜色默认取 border token，悬停切到 foreground。",
      render: <LinkInlineDemo />,
      code: `<p className="max-w-md text-body-lg text-muted-foreground">
  Learn more in the{" "}
  <Link href="/docs/components/button">Button documentation</Link> or read the
  release notes.
</p>`,
    },
  ],
  anatomy: `<Link href="/docs" iconLeft={<BookOpen />} iconRight={<ArrowRight />}>
  Label
</Link>`,
  props: [
    {
      part: "Link",
      props: [
        {
          name: "href",
          type: "string",
          description: "原生锚点 href。",
        },
        {
          name: "iconLeft / iconRight",
          type: "ReactNode",
          description: "可选图标槽；组件会包在 link-icon 槽里并统一为 16px。",
        },
        {
          name: "external",
          type: "boolean",
          default: "false",
          description:
            "添加 target=\"_blank\"、rel=\"noopener noreferrer\"，并在没有 iconRight 时补外链图标。",
        },
        {
          name: "target / rel",
          type: "string",
          description: "显式传入时覆盖 external 提供的默认值。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "链接文字，放在 link-label 槽内。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦 / 离开链接" },
    { keys: "Enter", action: "打开链接" },
  ],
  stylingHooks: [
    { name: 'data-slot="link"', description: "锚点根元素。" },
    { name: 'data-slot="link-label"', description: "文字容器。" },
    { name: 'data-slot="link-icon"', description: "图标容器；带 data-position=\"left\" | \"right\"。" },
    { name: "data-external", description: "external 链接标记。" },
    { name: "decoration-border / hover:decoration-foreground", description: "1px 下划线颜色。" },
    { name: "focus-visible:shadow-focus-ring", description: "1px 内环 + 2px 外环。" },
  ],
  classNameContract: [
    {
      part: "Link",
      accepts: "placement, width, max-w-*, margin, alignment, cursor-*",
      guidance:
        "只改布局。字号固定 15px/24px 的 text-body-lg，下划线粗细固定 1px，颜色和图标色走 token；不要用 className 改字重或颜色。",
    },
  ],
  accessibility: [
    "渲染真实 <a href>，保留浏览器右键、打开新标签页和键盘 Enter 行为。",
    "链接文字应描述目标；不要只写 here 或 click。",
    "external 链接在视觉上补外链图标，并且默认 target=\"_blank\" 与 rel=\"noopener noreferrer\"；可在链接文字里补充即将打开新窗口的提示。",
    "用户传入的装饰性图标应加 aria-hidden；组件自动补的外链图标已经 aria-hidden。",
    "下划线是固定 1px 而不是仅靠颜色区分，满足非颜色线索要求。",
  ],
  gotchas: [
    "external 自动外链图标只在没有传 iconRight 时出现；自己传 iconRight 时请自行决定是否用外链图标。",
    "Link 固定使用 15px text-body-lg；不要用 className 叠 text-body 或 text-meta 把它缩成表格字号。",
    "需要 Next.js 客户端路由时，当前 Link 只渲染原生 <a>；跨文档导航可以使用它，路由内跳转请在路由层包装或使用框架 Link 并复用 Minthe token 类。",
    "不要在 Link 内再嵌套交互元素；图标本身是展示内容。",
  ],
  patterns: [
    {
      title: "Inline documentation link",
      description: "正文内引用其他组件文档时保持一句完整描述，链接文字就是目标名称。",
      render: <LinkInlineDemo />,
      code: `<Link href="/docs/components/button">Button documentation</Link>`,
    },
    {
      title: "External reference",
      description: "外链默认补外链图标；若要指定其他图标，传 iconRight 覆盖。",
      render: <LinkDemo />,
      code: `<Link href="https://example.com" external>
  opens in a new tab
</Link>`,
    },
  ],
})
