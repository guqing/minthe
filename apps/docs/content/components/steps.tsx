import {
  StepsDividedDemo,
  StepsTimelineDemo,
} from "@/components/examples/steps-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "steps",
  title: "Steps",
  description:
    "把有序步骤渲染成时间线 timeline 或分隔行 divided 两种布局，支持 pending、current、complete、error 状态和自动编号。",
  group: "Content",
  examples: [
    {
      id: "timeline",
      title: "Timeline",
      description:
        "时间线用左侧竖线连接编号圆点，最后一个步骤自动隐藏连线；状态控制编号的颜色和底色。",
      render: <StepsTimelineDemo />,
      code: `<Steps variant="timeline">
  <StepsItem status="complete">
    <StepsIndicator />
    <StepsContent>
      <StepsTitle>Install</StepsTitle>
      <StepsDescription>Add @minthe/ui to your project.</StepsDescription>
    </StepsContent>
  </StepsItem>
  <StepsItem status="current">
    <StepsIndicator />
    <StepsContent>
      <StepsTitle>Configure</StepsTitle>
      <StepsDescription>Import the theme tokens once.</StepsDescription>
    </StepsContent>
  </StepsItem>
</Steps>`,
    },
    {
      id: "divided",
      title: "Divided rows with status",
      description:
        "divided 用横向分隔线代替时间线；演示通过按钮切换当前步骤，并自动把之前的步骤标成 complete。",
      render: <StepsDividedDemo />,
      code: `<Steps variant="divided">
  {steps.map((step, index) => (
    <StepsItem key={step.title} status={statusFor(index, current)}>
      <StepsIndicator />
      <StepsContent>
        <StepsTitle>{step.title}</StepsTitle>
        <StepsDescription>{step.description}</StepsDescription>
      </StepsContent>
    </StepsItem>
  ))}
</Steps>`,
    },
  ],
  anatomy: `<Steps variant="timeline">
  <StepsItem status="current">
    <StepsIndicator />
    <StepsContent>
      <StepsTitle>Configure</StepsTitle>
      <StepsDescription>Import the theme tokens once.</StepsDescription>
    </StepsContent>
  </StepsItem>
</Steps>`,
  props: [
    {
      part: "Steps",
      props: [
        {
          name: "variant",
          type: '"timeline" | "divided"',
          default: '"timeline"',
          description: "时间线或带分隔线的行布局。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "直接子 StepsItem 会自动分配从 1 开始的 index。",
        },
      ],
    },
    {
      part: "StepsItem",
      props: [
        {
          name: "index",
          type: "number",
          default: "自动序号",
          description: "覆盖自动编号，例如列表被 fragment 包裹时显式传入。",
        },
        {
          name: "status",
          type: '"pending" | "current" | "complete" | "error"',
          default: '"pending"',
          description: "步骤状态，决定编号样式和 data-status。",
        },
        {
          name: "aria-current",
          type: '"step"',
          description: "可由调用方传给当前步骤，补充无障碍语义。",
        },
      ],
    },
    {
      part: "StepsIndicator",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "可选自定义标记；不传时显示自动编号。",
        },
      ],
    },
    {
      part: "StepsContent",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "标题和说明的纵向容器。",
        },
      ],
    },
    {
      part: "StepsTitle",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "步骤标题，14px label。",
        },
      ],
    },
    {
      part: "StepsDescription",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "步骤补充说明。",
        },
      ],
    },
  ],
  keys: [{ keys: "—", action: "无内置键盘交互；步骤内的操作按钮保留自身键盘行为" }],
  stylingHooks: [
    { name: 'data-slot="steps"', description: "ol 根元素，带 group/steps。" },
    { name: 'data-variant="timeline"', description: "控制时间线或分隔行布局。" },
    { name: 'data-slot="steps-item"', description: "li 步骤项。" },
    { name: 'data-status="current"', description: "步骤状态，同时透传到指示器。" },
    { name: 'data-slot="steps-indicator"', description: "编号圆点。" },
    { name: 'data-slot="steps-content"', description: "内容列。" },
  ],
  classNameContract: [
    {
      part: "Steps",
      accepts: "width, max-width, margin, placement",
      guidance: "只改布局。间距、连线、分隔线和状态色由 variant / status 决定。",
    },
    {
      part: "StepsIndicator",
      accepts: "margin, align-self",
      guidance: "尺寸、圆角和状态色由组件和 status 控制。",
    },
  ],
  accessibility: [
    "根元素是原生 <ol>、步骤是 <li>，读屏器可以播报顺序和总数。",
    "状态颜色不是唯一信息：建议标题或说明里写明步骤结果。",
    "当前步骤可传 aria-current=\"step\"，让读屏器知道进行到哪一步。",
    "自定义 StepsIndicator 内容时保证可读，例如用 Check 图标配 sr-only 文本。",
  ],
  gotchas: [
    "自动编号只作用于 Steps 的直接 StepsItem 子元素；用 Fragment 包一层或嵌套其他组件时，给 StepsItem 显式传 index。",
    "timeline 的连线绘制在 StepsItem 的 before 伪元素上，最后一个自动隐藏；给 StepsItem 加自定义背景可能盖住连线。",
    "Steps 不提供步骤切换状态，current / complete 由调用方根据业务状态计算。",
    "StepsIndicator 是 span，不是标题；标题层级请由页面外层决定。",
  ],
  patterns: [
    {
      title: "Progress computed from step",
      description:
        "用当前步骤索引推导每一步的 status，保持 UI 和业务进度一致。",
      code: `function statusFor(index: number, current: number): StepStatus {
  if (index < current) return "complete"
  if (index === current) return "current"
  return "pending"
}`,
    },
  ],
})
