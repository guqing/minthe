import { ChangelogDemo } from "@/components/examples/changelog-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "changelog",
  title: "Changelog",
  description:
    "发布说明时间线，使用有序列表组织版本号、日期、标题和内容。适合产品更新日志和组件库变更页。",
  group: "Content",
  examples: [
    {
      id: "demo",
      title: "Release timeline",
      description:
        "每条记录用 ChangelogEntry 包裹，header 放版本和日期，标题与正文按语义分层。",
      render: <ChangelogDemo />,
      code: `<Changelog>
  <ChangelogEntry>
    <ChangelogHeader>
      <ChangelogVersion>v1.2.0</ChangelogVersion>
      <ChangelogDate dateTime="2026-12-01">December 1, 2026</ChangelogDate>
    </ChangelogHeader>
    <ChangelogTitle>Content UI components</ChangelogTitle>
    <ChangelogContent>
      <p>Added Alert, Card, Avatar and the content primitives.</p>
    </ChangelogContent>
  </ChangelogEntry>
</Changelog>`,
    },
  ],
  anatomy: `<Changelog>
  <ChangelogEntry>
    <ChangelogHeader>
      <ChangelogVersion>v1.2.0</ChangelogVersion>
      <ChangelogDate dateTime="2026-12-01">December 1, 2026</ChangelogDate>
    </ChangelogHeader>
    <ChangelogTitle>Content UI components</ChangelogTitle>
    <ChangelogContent>
      <p>Release details.</p>
    </ChangelogContent>
  </ChangelogEntry>
</Changelog>`,
  props: [
    {
      part: "Changelog",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "ChangelogEntry 列表，渲染为 ol。",
        },
      ],
    },
    {
      part: "ChangelogEntry",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "单条发布记录，渲染为 li 并绘制左侧时间线和圆点。",
        },
      ],
    },
    {
      part: "ChangelogHeader",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "版本号和日期的横向容器。",
        },
      ],
    },
    {
      part: "ChangelogVersion",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "版本号，等宽字体小徽章。",
        },
      ],
    },
    {
      part: "ChangelogDate",
      props: [
        {
          name: "dateTime",
          type: "string",
          description: "机器可读日期，写到 time 元素的 datetime 属性。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "可见日期文本。",
        },
      ],
    },
    {
      part: "ChangelogTitle",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "该版本标题，渲染为 h3。",
        },
      ],
    },
    {
      part: "ChangelogContent",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "变更正文容器，支持段落和列表。",
        },
      ],
    },
  ],
  keys: [{ keys: "—", action: "无键盘交互，按文档顺序阅读" }],
  stylingHooks: [
    { name: 'data-slot="changelog"', description: "ol 根元素。" },
    { name: 'data-slot="changelog-entry"', description: "li 记录，带左侧时间线。" },
    { name: 'data-slot="changelog-header"', description: "版本和日期容器。" },
    { name: 'data-slot="changelog-version"', description: "版本号徽章。" },
    { name: 'data-slot="changelog-date"', description: "time 元素。" },
    { name: 'data-slot="changelog-title"', description: "h3 标题。" },
    { name: 'data-slot="changelog-content"', description: "正文容器。" },
  ],
  classNameContract: [
    {
      part: "Changelog",
      accepts: "width, max-width, margin, placement",
      guidance: "只改布局。时间线、圆点和间距由组件决定。",
    },
    {
      part: "ChangelogEntry",
      accepts: "padding-bottom, margin",
      guidance: "不要覆盖 border-left，否则时间线会消失。",
    },
  ],
  accessibility: [
    "使用 ol / li 保留发布顺序语义。",
    "日期使用 time 元素并提供 dateTime，机器和读屏器都能理解。",
    "ChangelogTitle 是 h3，放在合适的页面标题层级下。",
    "版本号只是视觉标签，颜色不承担唯一语义。",
  ],
  gotchas: [
    "最新版本通常放在最前面，组件不会自动排序。",
    "ChangelogEntry 的时间线和圆点依赖 border-left 与 before 伪元素，自定义 left 样式可能错位。",
    "ChangelogContent 内用 p 分段，不要整段塞进一个 span。",
  ],
  patterns: [
    {
      title: "Breaking change release",
      description: "在内容区域用高亮标出需要迁移的变更。",
      code: `<ChangelogEntry>
  <ChangelogHeader>
    <ChangelogVersion>v2.0.0</ChangelogVersion>
    <ChangelogDate dateTime="2027-01-15">January 15, 2027</ChangelogDate>
  </ChangelogHeader>
  <ChangelogTitle>Breaking changes</ChangelogTitle>
  <ChangelogContent>
    <p>Legacy props were removed. See the migration guide.</p>
  </ChangelogContent>
</ChangelogEntry>`,
    },
  ],
})
