import {
  ApiFieldDemo,
  ApiFieldResponseDemo,
} from "@/components/examples/api-field-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "api-field",
  title: "API field",
  description:
    "API 参数或响应字段卡片：Header 放字段名、类型和 Badge，Description 写说明，多个 Footer strip 放默认值和约束，子字段用 Collapsible 折叠展示。",
  group: "Navigation",
  examples: [
    {
      id: "parameter",
      title: "Request parameter",
      description:
        "字段名用 mono code，类型放旁边，Badge 通过 ApiFieldBadges 排列；Footer 可重复多条；子字段放进 Collapsible 触发器。",
      render: <ApiFieldDemo />,
      code: `<ApiField>
  <ApiFieldHeader>
    <ApiFieldName>cursor</ApiFieldName>
    <ApiFieldType>string</ApiFieldType>
    <ApiFieldBadges className="ml-auto">
      <Badge variant="outline" size="small">Optional</Badge>
    </ApiFieldBadges>
  </ApiFieldHeader>
  <ApiFieldDescription>
    Opaque pagination cursor returned by the previous response.
  </ApiFieldDescription>
  <ApiFieldFooter>
    <ApiFieldMeta label="Default">null</ApiFieldMeta>
    <ApiFieldMeta label="Query">?cursor=</ApiFieldMeta>
  </ApiFieldFooter>
  <ApiFieldDisclosure>
    <ApiFieldDisclosureTrigger>Show 1 child field</ApiFieldDisclosureTrigger>
    <ApiFieldDisclosureContent>
      <ApiFieldChildren>
        <ApiField>...</ApiField>
      </ApiFieldChildren>
    </ApiFieldDisclosureContent>
  </ApiFieldDisclosure>
</ApiField>`,
    },
    {
      id: "response",
      title: "Response field",
      description:
        "响应字段用多个 ApiFieldFooter strip 分别展示枚举值和只读约束；每条 strip 自带顶部分隔线与 muted 底色。",
      render: <ApiFieldResponseDemo />,
      code: `<ApiField>
  <ApiFieldHeader>
    <ApiFieldName>status</ApiFieldName>
    <ApiFieldType>enum</ApiFieldType>
    <ApiFieldBadges className="ml-auto">
      <Badge variant="success" size="small">Required</Badge>
    </ApiFieldBadges>
  </ApiFieldHeader>
  <ApiFieldDescription>
    Current lifecycle state of the deployment.
  </ApiFieldDescription>
  <ApiFieldFooter>
    <ApiFieldMeta label="Enum">active | paused | archived</ApiFieldMeta>
  </ApiFieldFooter>
  <ApiFieldFooter>
    <ApiFieldMeta label="Read only">true</ApiFieldMeta>
  </ApiFieldFooter>
</ApiField>`,
    },
  ],
  anatomy: `<ApiField>
  <ApiFieldHeader>
    <ApiFieldName>cursor</ApiFieldName>
    <ApiFieldType>string</ApiFieldType>
    <ApiFieldBadges><Badge size="small">Optional</Badge></ApiFieldBadges>
  </ApiFieldHeader>
  <ApiFieldDescription>Field description.</ApiFieldDescription>
  <ApiFieldFooter>
    <ApiFieldMeta label="Default">null</ApiFieldMeta>
  </ApiFieldFooter>
  <ApiFieldDisclosure>
    <ApiFieldDisclosureTrigger>Show child fields</ApiFieldDisclosureTrigger>
    <ApiFieldDisclosureContent>
      <ApiFieldChildren>
        <ApiField>...</ApiField>
      </ApiFieldChildren>
    </ApiFieldDisclosureContent>
  </ApiFieldDisclosure>
</ApiField>`,
  props: [
    {
      part: "ApiField",
      props: [
        {
          name: "className",
          type: "string",
          description: "只接受布局类；卡片边框、圆角、底色和阴影由组件控制。",
        },
      ],
    },
    {
      part: "ApiFieldHeader",
      props: [
        {
          name: "className",
          type: "string",
          description: "横向排列并自动换行；只接受布局类。",
        },
      ],
    },
    {
      part: "ApiFieldName",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "参数或字段名，渲染为 <code> 并使用 14px mono。",
        },
      ],
    },
    {
      part: "ApiFieldType",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "类型文本，使用 13px mono 和 muted 色。",
        },
      ],
    },
    {
      part: "ApiFieldBadges",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Badge 等状态标签容器；通常是 <Badge size=\"small\">。",
        },
      ],
    },
    {
      part: "ApiFieldDescription",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "字段说明正文，14px muted。",
        },
      ],
    },
    {
      part: "ApiFieldFooter",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description:
            "底部信息条，可重复多条；每条带顶部分隔线和 muted 底色，常用于默认值、约束或枚举。",
        },
      ],
    },
    {
      part: "ApiFieldMeta",
      props: [
        {
          name: "label",
          type: "ReactNode",
          description: "必填。信息标签，例如 Default、Enum、Read only。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "信息值，使用 13px mono 前景色。",
        },
      ],
    },
    {
      part: "ApiFieldDisclosure",
      props: [
        {
          name: "open / defaultOpen",
          type: "boolean",
          default: "false",
          description: "受控或非受控展开状态，透传 Collapsible。",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description: "展开变化回调，保留 Base UI eventDetails。",
        },
      ],
    },
    {
      part: "ApiFieldDisclosureTrigger",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "触发器文字，例如 Show 1 child field；左侧自动带旋转箭头。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "默认 render 到 Button ghost/small；替换成非按钮元素时传 nativeButton={false}。",
        },
      ],
    },
    {
      part: "ApiFieldDisclosureContent",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "展开面板内容，默认带顶部分隔线和 p-2 容器。",
        },
      ],
    },
    {
      part: "ApiFieldChildren",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "子字段容器，纵向排列多个 ApiField。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "聚焦 ApiFieldDisclosureTrigger" },
    { keys: "Enter / Space", action: "展开或收起子字段" },
    { keys: "Tab", action: "进入展开后的子字段内容" },
  ],
  stylingHooks: [
    { name: 'data-slot="api-field"', description: "卡片根元素。" },
    { name: 'data-slot="api-field-header"', description: "字段名、类型和 Badge 的横向容器。" },
    { name: 'data-slot="api-field-name"', description: "字段名 code 元素。" },
    { name: 'data-slot="api-field-type"', description: "类型文本。" },
    { name: 'data-slot="api-field-badges"', description: "状态 Badge 容器。" },
    { name: 'data-slot="api-field-description"', description: "字段说明。" },
    { name: 'data-slot="api-field-footer"', description: "底部信息条。" },
    { name: 'data-slot="api-field-meta"', description: "标签加值的 meta 组合。" },
    { name: 'data-component="api-field-disclosure"', description: "子字段折叠容器（保留 Collapsible 的 data-slot=\"collapsible\"）。" },
    { name: 'data-component="api-field-disclosure-trigger"', description: "子字段折叠触发按钮（保留 Button 的 data-slot=\"button\"）。" },
    { name: 'data-component="api-field-disclosure-content"', description: "Collapsible 动画面板（保留 data-slot=\"collapsible-content\"）。" },
    { name: 'data-slot="api-field-children"', description: "子字段列表容器。" },
    { name: "data-panel-open", description: "触发器展开状态，箭头据此旋转 90 度。" },
    { name: "--collapsible-panel-height", description: "Collapsible 面板高度动画变量。" },
  ],
  classNameContract: [
    {
      part: "ApiField",
      accepts: "width, max-w-*, margin, placement",
      guidance: "只改卡片在页面中的布局；边框、圆角、阴影和内容分段由组件控制。",
    },
    {
      part: "ApiFieldHeader",
      accepts: "layout, wrap, gap-*, margin",
      guidance: "类型和 Badge 的字号、颜色由子组件决定。",
    },
    {
      part: "ApiFieldName / ApiFieldType / ApiFieldDescription",
      accepts: "layout classes only",
      guidance: "字号、mono 字体、颜色和内边距固定。",
    },
    {
      part: "ApiFieldBadges",
      accepts: "margin, placement, gap-*",
      guidance: "常用 ml-auto 把 Badge 推到行尾；Badge 样式由 Badge variant/size 控制。",
    },
    {
      part: "ApiFieldFooter",
      accepts: "layout, gap-*, padding",
      guidance: "底色、顶部分隔线和字号由组件控制。",
    },
    {
      part: "ApiFieldDisclosureTrigger",
      accepts: "width, justify-*, margin",
      guidance:
        "使用 Button ghost/small，高度、字号、内边距和颜色都由 Button 决定；className 只改布局，如 w-full justify-start。图标尺寸和旋转由组件控制。",
    },
    {
      part: "ApiFieldDisclosureContent / ApiFieldChildren",
      accepts: "layout classes only",
      guidance: "面板高度动画和内边距由 Collapsible 与组件控制，不要覆盖 height 变量。",
    },
  ],
  accessibility: [
    "字段名渲染为 <code>，类型与说明保持独立节点；辅助技术可以分块读取字段名、类型和描述。",
    "ApiFieldDisclosureTrigger 基于 CollapsibleTrigger 渲染为原生 Button，自动维护 aria-expanded 和 aria-controls。",
    "展开箭头 aria-hidden，不进入按钮可访问名称；按钮文字应说明将展开什么，例如 Show 1 child field。",
    "Badge 传递状态文字而不是只靠颜色；Required、Optional、Deprecated 等词本身可读。",
    "Footer 的 label 与值在同一个 ApiFieldMeta 中；多组信息按从上到下阅读顺序排列。",
  ],
  gotchas: [
    "ApiFieldDisclosureTrigger 默认 render 到 Button，按钮自带 variant/size；若传自定义 render 到非按钮元素，必须传 nativeButton={false}。",
    "卡片根元素设置了 overflow-hidden 来裁切圆角；展开内容不要使用负 margin 溢出卡片。",
    "每条 ApiFieldFooter 都是独立 strip，自带 border-t 和 muted 背景；不需要再手动加分隔线。",
    "子字段必须放在 ApiFieldChildren 里并在外层用 ApiFieldDisclosureContent 包住，才能获得 Collapsible 的高度动画。",
    "Badge 从 @minthe/ui/badge 引入并放进 ApiFieldBadges；ApiField 不内置状态变体，避免把 API 语义写死在组件里。",
  ],
  patterns: [
    {
      title: "Nested object parameter",
      description: "有子字段的参数把子 ApiField 放进 ApiFieldChildren，用触发器描述数量。",
      render: <ApiFieldDemo />,
      code: `<ApiFieldDisclosure>
  <ApiFieldDisclosureTrigger>Show 1 child field</ApiFieldDisclosureTrigger>
  <ApiFieldDisclosureContent>
    <ApiFieldChildren>
      <ApiField>
        <ApiFieldHeader>
          <ApiFieldName>id</ApiFieldName>
          <ApiFieldType>string</ApiFieldType>
        </ApiFieldHeader>
      </ApiField>
    </ApiFieldChildren>
  </ApiFieldDisclosureContent>
</ApiFieldDisclosure>`,
    },
    {
      title: "Response constraints",
      description: "响应字段用多条 Footer strip 拆开枚举、只读等约束，保持每行一件事。",
      render: <ApiFieldResponseDemo />,
      code: `<ApiFieldFooter>
  <ApiFieldMeta label="Enum">active | paused | archived</ApiFieldMeta>
</ApiFieldFooter>
<ApiFieldFooter>
  <ApiFieldMeta label="Read only">true</ApiFieldMeta>
</ApiFieldFooter>`,
    },
  ],
})
