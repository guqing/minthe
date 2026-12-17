import type { ReactNode } from "react"
import type { ComponentDoc as UnifiedComponentDoc } from "./component-doc-types"
import {
  BadgeDemo,
  ButtonDemo,
  CheckboxDemo,
  FieldDemo,
  InputDemo,
  KbdDemo,
  LabelDemo,
  RadioDemo,
  ScrollAreaDemo,
  SegmentedControlDemo,
  SeparatorDemo,
  SkeletonDemo,
  SpinnerDemo,
  SwitchDemo,
  TextareaDemo,
} from "@/components/examples/phase1-demos"
import { BadgePlayground } from "@/components/playgrounds/badge"
import { CheckboxPlayground } from "@/components/playgrounds/checkbox"
import { InputPlayground } from "@/components/playgrounds/input"
import { SwitchPlayground } from "@/components/playgrounds/switch"
import { componentGroupForSlug } from "./docs-nav"

export type PropRow = {
  name: string
  type: string
  default?: string
  description: string
}

export type LegacyComponentDoc = {
  slug: string
  title: string
  description: string
  demo: ReactNode
  playground?: ReactNode
  props: PropRow[]
  classNameContract: string
}

export const componentDocs: LegacyComponentDoc[] = [
  {
    slug: "button",
    title: "Button",
    description:
      "Mentha 的唯一按钮原语：六种 variant、两种高度，可选 square 形状和 loading 状态。",
    demo: <ButtonDemo />,
    props: [
      {
        name: "variant",
        type: '"primary" | "brand" | "secondary" | "tertiary" | "ghost" | "destructive"',
        description: "必填。按强调层级选择，不按颜色选择。",
      },
      {
        name: "size",
        type: '"base" | "small"',
        default: "—",
        description: "必填。base 高 32px，small 高 28px。",
      },
      {
        name: "shape",
        type: '"default" | "square"',
        default: '"default"',
        description: "square 时宽度等于高度；图标按钮要配 aria-label。",
      },
      {
        name: "render",
        type: "ReactElement | function",
        description: "换元素；不是 <button> 时加 nativeButton={false}。",
      },
    ],
    classNameContract:
      "只接受布局类：宽度、margin、position、grid 放置和 cursor。颜色、圆角、内边距由 variant / size / shape 决定。",
  },
  {
    slug: "badge",
    title: "Badge",
    description: "13px 的静态标签，带 alert、success、warning 和 info 变体。",
    demo: <BadgeDemo />,
    playground: <BadgePlayground />,
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "success" | "warning" | "info"',
        default: '"default"',
        description: "语义变体，不是任意颜色。",
      },
      {
        name: "size",
        type: '"base" | "small"',
        default: '"base"',
        description: "base 高 24px，small 高 20px。",
      },
    ],
    classNameContract: "只接受布局类；状态色走 variant。",
  },
  {
    slug: "kbd",
    title: "Kbd",
    description: "一个键盘键，KbdGroup 负责并排和间距。",
    demo: <KbdDemo />,
    props: [
      {
        name: "children",
        type: "ReactNode",
        description: "键名、符号或平台相关文本。",
      },
    ],
    classNameContract: "只接受布局类；字体和边框由组件决定。",
  },
  {
    slug: "input",
    title: "Input",
    description:
      "抬升表面上的单行字段，带 Mentha 焦点环和 invalid 状态。",
    demo: <InputDemo />,
    playground: <InputPlayground />,
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "受控或非受控值，原样透传 Base UI Input。",
      },
      {
        name: "onValueChange",
        type: "(value, eventDetails) => void",
        description: "值变化回调，保留 Base UI 的事件细节。",
      },
      {
        name: "aria-invalid",
        type: "boolean",
        description: "错误态；边框和阴影切到 destructive。",
      },
      {
        name: "align",
        type: '"start" | "end"',
        default: '"start"',
        description:
          "文本对齐方式。end 时右对齐并使用等宽数字，适合数值输入框；写入 data-align。",
      },
      {
        name: "font",
        type: '"body" | "code"',
        default: '"body"',
        description:
          "文字字体。code 时使用等宽字体与 13px 代码字号，适合只读标识符；写入 data-font。",
      },
    ],
    classNameContract:
      "只接受宽度、margin、position 等布局类；对齐与字体走 align / font，不要改高度、圆角、边框颜色和背景。",
  },
  {
    slug: "textarea",
    title: "Textarea",
    description: "多行字段，共享 Input 的 Label、Description 和 Error 结构。",
    demo: <TextareaDemo />,
    props: [
      {
        name: "rows / value / defaultValue",
        type: "number | string",
        description: "原生 textarea 属性，原样透传。",
      },
    ],
    classNameContract: "只接受布局类；高度由内容或 rows 决定。",
  },
  {
    slug: "field",
    title: "Field",
    description:
      "Field、FieldLabel、FieldDescription、FieldError 和 FieldControl 负责标签、说明和错误关联。",
    demo: <FieldDemo />,
    props: [
      {
        name: "disabled",
        type: "boolean",
        description: "Field 的禁用态；标签和说明会同步变淡。",
      },
      {
        name: "invalid",
        type: "boolean",
        description: "错误态；说明和边框切到 destructive。",
      },
    ],
    classNameContract:
      "Field 负责纵向堆叠；不要在 FieldLabel 上叠字重，字号和字重已经固定。",
  },
  {
    slug: "label",
    title: "Label",
    description: "14px、500 字重的字段标签，带禁用态。",
    demo: <LabelDemo />,
    props: [
      {
        name: "htmlFor",
        type: "string",
        description: "关联的表单控件 id。",
      },
    ],
    classNameContract: "只接受布局类；不要叠 font-medium。",
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description: "15px 的 Base UI 复选框，带 Mentha 勾选标记。",
    demo: <CheckboxDemo />,
    playground: <CheckboxPlayground />,
    props: [
      {
        name: "checked / defaultChecked",
        type: "boolean",
        description: "受控或非受控勾选状态。",
      },
      {
        name: "onCheckedChange",
        type: "(checked, eventDetails) => void",
        description: "勾选变化回调。",
      },
    ],
    classNameContract:
      "只接受布局类；尺寸固定 16px，点击热区由 ::after 扩展。",
  },
  {
    slug: "radio",
    title: "Radio",
    description: "RadioGroup + RadioGroupItem，基于 Base UI Radio。",
    demo: <RadioDemo />,
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "RadioGroup 的受控或非受控值。",
      },
      {
        name: "onValueChange",
        type: "(value, eventDetails) => void",
        description: "选中值变化回调。",
      },
    ],
    classNameContract: "只接受布局类；圆点尺寸和颜色由组件决定。",
  },
  {
    slug: "switch",
    title: "Switch",
    description: "28px 下沉轨道，滑块 20px，选中轨道使用 brand 色。",
    demo: <SwitchDemo />,
    playground: <SwitchPlayground />,
    props: [
      {
        name: "checked / defaultChecked",
        type: "boolean",
        description: "受控或非受控开关状态。",
      },
      {
        name: "size",
        type: '"default" | "sm"',
        default: '"default"',
        description: "default 高 28px，sm 高 20px。",
      },
    ],
    classNameContract: "只接受布局类；轨道和滑块尺寸由 size 决定。",
  },
  {
    slug: "segmented-control",
    title: "Segmented control",
    description:
      "把 RadioGroup 画成一排分段，基于 Base UI Toggle Group。",
    demo: <SegmentedControlDemo />,
    props: [
      {
        name: "value / defaultValue",
        type: "string[]",
        description: "按下项的数组；单选用一个值。",
      },
      {
        name: "onValueChange",
        type: "(value, eventDetails) => void",
        description: "按下项变化回调。",
      },
    ],
    classNameContract: "只接受布局类；段宽由内容决定。",
  },
  {
    slug: "spinner",
    title: "Spinner",
    description: "16px 的不确定进度指示器，可继承 currentColor。",
    demo: <SpinnerDemo />,
    props: [
      {
        name: "className",
        type: "string",
        description: "只用于尺寸和布局；颜色继承 currentColor。",
      },
    ],
    classNameContract: "只接受尺寸和布局类；不要改颜色。",
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    description: "带循环 shimmer 的占位块，形状由调用方决定。",
    demo: <SkeletonDemo />,
    props: [
      {
        name: "className",
        type: "string",
        description: "用于高度、宽度和圆角；不要改背景色。",
      },
    ],
    classNameContract: "只接受尺寸和布局类；背景色走 muted。",
  },
  {
    slug: "separator",
    title: "Separator",
    description: "0.5px 发丝线，支持水平和垂直。",
    demo: <SeparatorDemo />,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "分隔方向。",
      },
    ],
    classNameContract: "只接受布局类；颜色走 border。",
  },
  {
    slug: "scroll-area",
    title: "Scroll area",
    description: "Base UI Scroll Area，细圆角滚动条。",
    demo: <ScrollAreaDemo />,
    props: [
      {
        name: "className",
        type: "string",
        description: "必须给高度，滚动条才会出现。",
      },
    ],
    classNameContract: "只接受尺寸和布局类；滚动条颜色走 border。",
  },
]

export { componentDocs as legacyComponentDocs }

export function toUnifiedDoc(doc: LegacyComponentDoc): UnifiedComponentDoc {
  return {
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    group: componentGroupForSlug(doc.slug, "Form controls"),
    playground: doc.playground,
    examples: [
      {
        id: "preview",
        title: "Preview",
        render: doc.demo,
      },
    ],
    props: [{ part: doc.title, props: doc.props }],
    classNameContract: [
      {
        part: doc.title,
        accepts: doc.classNameContract,
      },
    ],
  }
}
