import {
  VideoEmbedDemo,
  VideoLoopDemo,
  VideoPlayerDemo,
} from "@/components/examples/video-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "video",
  title: "Video",
  description:
    "视频播放器卡片：带控件的播放器、GIF 风格的静音循环，以及点击后才加载 iframe 的 YouTube / Vimeo / Loom 门面。",
  group: "Media",
  examples: [
    {
      id: "player",
      title: "Player",
      description:
        "默认渲染原生 <video controls>，并在后台尝试用 video.js 增强；库不可用时自动保留原生控件并带 data-engine=\"fallback\"。",
      render: <VideoPlayerDemo />,
      code: `<Video
  src="https://example.com/demo.mp4"
  title="Product demo"
  poster="/poster.jpg"
  caption="Two minute walkthrough"
/>`,
    },
    {
      id: "loop",
      title: "GIF-style loop",
      description:
        "variant=\"loop\" 时默认静音、自动播放、循环且不显示控件，适合背景演示或动画替代。",
      render: <VideoLoopDemo />,
      code: `<Video
  variant="loop"
  src="https://example.com/loop.mp4"
  title="Ambient loop"
  aspectRatio="4/3"
/>`,
    },
    {
      id: "embed",
      title: "Click-to-load embed",
      description:
        "variant=\"embed\" 先显示带播放按钮的门面，点击后才创建第三方 iframe，避免首屏加载播放器脚本。",
      render: <VideoEmbedDemo />,
      code: `<Video
  variant="embed"
  src="https://www.youtube.com/watch?v=VIDEO_ID"
  title="Launch video"
/>`,
    },
  ],
  anatomy: `<Video
  src="/demo.mp4"
  title="Product demo"
  variant="player"
  caption="Two minute walkthrough"
/>`,
  props: [
    {
      part: "Video",
      props: [
        {
          name: "src",
          type: "string",
          description: "必填。视频地址，或 YouTube / Vimeo / Loom 的分享链接或 ID。",
        },
        {
          name: "title",
          type: "string",
          description:
            "必填。播放器的 aria-label、embed 的 iframe title，以及门面按钮的 Play {title} 名称。",
        },
        {
          name: "variant",
          type: '"player" | "loop" | "embed"',
          default: '"player"',
          description: "player 带控件；loop 静音循环；embed 点击加载 iframe。",
        },
        {
          name: "provider",
          type: '"youtube" | "vimeo" | "loom"',
          description: "embed 模式下可选；省略时从 src 自动识别。",
        },
        {
          name: "poster",
          type: "string",
          description: "视频封面或门面背景图。",
        },
        {
          name: "caption",
          type: "ReactNode",
          description: "渲染在卡片下方的 figcaption。",
        },
        {
          name: "aspectRatio",
          type: '"16/9" | "4/3" | "1/1"',
          default: '"16/9"',
          description: "画框比例。",
        },
        {
          name: "controls / autoPlay / loop / muted",
          type: "boolean",
          description:
            "player 默认 controls=true；loop 默认 autoPlay/loop/muted=true 且 controls=false。",
        },
        {
          name: "engine",
          type: '"videojs" | "native"',
          default: '"videojs"',
          description:
            "player 模式下是否尝试懒加载 video.js；native 跳过动态导入，直接使用原生控件。",
        },
        {
          name: "onEngineFallback",
          type: "(error: unknown) => void",
          description: "video.js 加载或初始化失败时回调；画面继续使用原生 video。",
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
    { keys: "Tab", action: "聚焦播放器控件或 embed 门面的播放按钮" },
    { keys: "Enter / Space", action: "激活门面按钮并加载第三方 iframe" },
    { keys: "原生媒体键", action: "聚焦原生 video 控件后使用浏览器媒体快捷键" },
  ],
  stylingHooks: [
    { name: 'data-slot="video"', description: "根 figure，带 data-variant 和 data-engine。" },
    { name: 'data-slot="video-frame"', description: "固定比例的媒体画框。" },
    { name: 'data-slot="video-player"', description: "video 元素，带 data-engine。" },
    { name: 'data-slot="video-facade"', description: "embed 点击前门面按钮。" },
    { name: 'data-slot="video-poster"', description: "门面封面图。" },
    { name: 'data-slot="video-play"', description: "门面播放图标圆点。" },
    { name: 'data-slot="video-embed"', description: "点击后加载的 iframe。" },
    { name: 'data-slot="video-caption"', description: "底部说明。" },
    { name: 'data-component="video"', description: "组件级选择器。" },
  ],
  classNameContract: [
    {
      part: "Video",
      accepts: "width, max-w-*, margin, position, grid placement",
      guidance:
        "只控制卡片占位。画框比例由 aspectRatio 决定，颜色、圆角和边框由组件负责。",
    },
  ],
  accessibility: [
    "title 是必填项，用于视频 aria-label、iframe title 和门面按钮的可访问名称（Play {title}）。",
    "embed 门面在点击前不创建 iframe，避免自动播放第三方内容和额外请求；点击后焦点随 iframe 自然进入。",
    "loop 变体默认静音，符合浏览器自动播放策略；它没有控件，应当只用于装饰性内容，并在 caption 里说明。",
    "caption 使用 figcaption，和媒体画框在同一 figure 中关联。",
  ],
  gotchas: [
    "catalog 里的 video.js 10 是迁移提示包，不包含播放器；调用会抛出 VJS8_LEGACY_* 错误。组件捕获后回退到原生 <video controls>，并标记 data-engine=\"fallback\"。",
    "需要在首屏完全跳过 video.js 动态导入时传 engine=\"native\"。",
    "embed 模式会解析 YouTube（含 youtu.be、shorts）、Vimeo 和 Loom 的常见链接；其他地址原样作为 iframe src。",
    "loop 变体默认无控件；需要暂停或拖动进度时改用 variant=\"player\"。",
    "切换 src 时 embed 门面会重新收起，需要用户再次点击。",
  ],
  patterns: [
    {
      title: "无控件的环境循环",
      description: "背景氛围动图用 loop + 4/3，并给出简短的 caption 说明内容。",
      render: <VideoLoopDemo />,
      code: `<Video variant="loop" src="/ambient.mp4" title="Ambient loop" aspectRatio="4/3" />`,
    },
  ],
})
