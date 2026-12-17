import { ConditionalContentDemo } from "@/components/examples/conditional-content-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "conditional-content",
  title: "Conditional content",
  description:
    "带斜纹下沉背景的提示块，用来标记只对部分读者展示的内容。支持标题和受众徽章，视觉上明确区分条件区块。",
  group: "Content",
  examples: [
    {
      id: "demo",
      title: "Audience blocks",
      description:
        "默认标题是 Conditional content；可以用 label 和 audience 说明条件，也可以两者都设为 null 只保留斜纹块。",
      render: <ConditionalContentDemo />,
      code: `<ConditionalContent label="Internal only" audience="Enterprise plan">
  <p>The entire block is visible only to Enterprise workspaces.</p>
</ConditionalContent>`,
    },
  ],
  anatomy: `<ConditionalContent label="Internal only" audience="Enterprise plan">
  <p>Private notes for this audience.</p>
</ConditionalContent>`,
  props: [
    {
      part: "ConditionalContent",
      props: [
        {
          name: "label",
          type: "ReactNode | null",
          default: '"Conditional content"',
          description: "区块标题；传 null 可隐藏标题栏。",
        },
        {
          name: "audience",
          type: "ReactNode | null",
          description: "右侧受众徽章，例如 Enterprise plan。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "条件内容正文。",
        },
      ],
    },
  ],
  keys: [{ keys: "—", action: "无键盘交互，作为静态说明块阅读" }],
  stylingHooks: [
    { name: 'data-slot="conditional-content"', description: "根元素，role=note。" },
    { name: 'data-slot="conditional-content-header"', description: "标题栏。" },
    { name: 'data-slot="conditional-content-label"', description: "条件标签。" },
    { name: 'data-slot="conditional-content-audience"', description: "受众徽章。" },
    { name: 'data-slot="conditional-content-body"', description: "内容容器。" },
  ],
  classNameContract: [
    {
      part: "ConditionalContent",
      accepts: "width, max-width, margin, placement",
      guidance: "只改布局。斜纹背景、边框、圆角和内边距由组件决定。",
    },
  ],
  accessibility: [
    "根元素设置 role=\"note\"，让读屏器知道这是补充说明块。",
    "条件受众要写在可见文字里，不要只靠斜纹背景表达。",
    "斜纹背景来自语义 token 的重复线性渐变，暗色模式自动切换。",
  ],
  gotchas: [
    "组件只负责呈现，不会根据用户身份隐藏或显示内容；条件判断必须由上层完成。",
    "默认标题和受众徽章都是可见文本；如果周围文本已经说明条件，可以传 label={null}。",
    "不要把这个区块放进表格单元格等受限布局，斜纹背景在小尺寸下会显得杂乱。",
  ],
  patterns: [
    {
      title: "Plan-gated section",
      description: "在文档中标记仅企业版可用的步骤，并在正文中重复说明。",
      code: `{isEnterprise ? (
  <ConditionalContent label="Enterprise only" audience="Admin">
    <p>Configure SSO in workspace settings.</p>
  </ConditionalContent>
) : null}`,
    },
  ],
})
