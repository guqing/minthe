import { SkeletonCardDemo } from "@/components/examples/skeleton/card"
import { SkeletonLoadingDemo } from "@/components/examples/skeleton/loading"
import { SkeletonTextDemo } from "@/components/examples/skeleton/text"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "skeleton",
  title: "Skeleton",
  description:
    "带循环 pulse 动画的占位块，使用 muted 背景；高度、宽度和圆角由调用方通过 className 决定。",
  group: "Components",
  examples: [
    {
      id: "text",
      title: "Text lines",
      description: "用不同宽度模拟段落行，保持每行高度 16px（h-4）与 8px 间距。",
      render: <SkeletonTextDemo />,
      code: exampleSources["skeleton/text"],
    },
    {
      id: "card",
      title: "Card placeholder",
      description:
        "组合圆形头像和两行文字占位，形状完全由调用方的尺寸和圆角类决定。",
      render: <SkeletonCardDemo />,
      code: exampleSources["skeleton/card"],
    },
    {
      id: "loading",
      title: "Loading state",
      description:
        "在真实内容加载前后用同一区域互换 Skeleton 和内容；示例用 Switch 切换，便于观察布局稳定。",
      render: <SkeletonLoadingDemo />,
      code: exampleSources["skeleton/loading"],
    },
  ],
  anatomy: `<Skeleton className="h-4 w-3/4" />
<Skeleton className="size-10 rounded-full" />`,
  props: [
    {
      part: "Skeleton",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "用于高度、宽度和圆角（如 h-4 w-3/4、size-10 rounded-full）；背景色固定为 muted，不要覆盖。",
        },
        {
          name: "children / 原生 div 属性",
          type: "React.ComponentProps<\"div\">",
          description: "透传原生 div 属性；通常为空占位。",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "—",
      action: "Skeleton 是非交互占位块，不进入 Tab 顺序，不响应按键。",
    },
  ],
  stylingHooks: [
    { name: 'data-slot="skeleton"', description: "根元素。" },
    { name: "animate-pulse", description: "循环透明度动画。" },
    { name: "bg-muted", description: "占位背景色。" },
    { name: "rounded-md", description: "默认圆角 6px，可用 className 覆盖形状。" },
  ],
  classNameContract: [
    {
      part: "Skeleton",
      accepts: "height, width, size-*, rounded-*, margin, placement",
      guidance:
        "只改尺寸、圆角和布局；背景色固定为 muted，不要用 className 改颜色或动画。",
    },
  ],
  accessibility: [
    "Skeleton 是装饰性占位，建议加 aria-hidden=\"true\"，同时在区域上提供加载文字或状态角色。",
    "保持占位尺寸接近真实内容，避免加载完成后布局跳动。",
    "不要在 Skeleton 里放可读文本；需要描述时用视觉隐藏的状态文字。",
  ],
  gotchas: [
    "不要改背景色；不同表面上的对比度由 muted token 统一保证。",
    "不要用 Skeleton 替代加载失败状态；失败时应显示错误信息和重试入口。",
    "动画是循环的；需要尊重 prefers-reduced-motion 时在调用方样式里处理。",
  ],
})
