import { ConditionalContentDefaultDemo } from "@/components/examples/conditional-content/default"
import { ConditionalContentLabeledDemo } from "@/components/examples/conditional-content/labeled"
import { ConditionalContentHeaderlessDemo } from "@/components/examples/conditional-content/headerless"
import { ConditionalContentPlanGatedSectionDemo } from "@/components/examples/conditional-content/plan-gated-section"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "conditional-content",
  title: "Conditional content",
  description:
    "带斜纹下沉背景的提示块，用来标记只对部分读者展示的内容。支持标题和受众徽章，视觉上明确区分条件区块。",
  group: "Components",
  examples: [
    {
      id: "default",
      title: "Default block",
      description:
        "不传 label 和 audience 时使用默认标题 “Conditional content”；正文直接放在 children 里。",
      render: <ConditionalContentDefaultDemo />,
      code: exampleSources["conditional-content/default"],
    },
    {
      id: "labeled",
      title: "Labeled audience",
      description:
        "label 说明条件，audience 在标题栏右侧渲染为受众徽章，例如 Enterprise plan。",
      render: <ConditionalContentLabeledDemo />,
      code: exampleSources["conditional-content/labeled"],
    },
    {
      id: "headerless",
      title: "Headerless block",
      description:
        "label 和 audience 都传 null 时隐藏整个标题栏，只保留斜纹背景和正文。",
      render: <ConditionalContentHeaderlessDemo />,
      code: exampleSources["conditional-content/headerless"],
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
      description: "只传 label 不传 audience 时标题栏只显示条件标签；正文再次写明 Enterprise plan，避免只靠徽章表达条件。",
      render: <ConditionalContentPlanGatedSectionDemo />,
      code: exampleSources["conditional-content/plan-gated-section"],
    },
  ],
})
