import { TreeBasicDemo } from "@/components/examples/tree/basic"
import { TreeControlledDemo } from "@/components/examples/tree/controlled"
import { TreeLinksDemo } from "@/components/examples/tree/links"
import { TreeNavigationSidebarDemo } from "@/components/examples/tree/navigation-sidebar"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "tree",
  title: "Tree",
  description:
    "用 Collapsible 和 Button 组合的导航树：支持展开/收起、选中项、链接项、禁用项、图标、行尾操作和方向键导航。",
  group: "Navigation",
  examples: [
    {
      id: "basic",
      title: "Basic",
      description:
        "传 items 渲染层级；点击带子项的标题会同时展开/收起并选中，下方显示当前选中和展开状态。",
      render: <TreeBasicDemo />,
      code: exampleSources["tree/basic"],
    },
    {
      id: "controlled",
      title: "Controlled",
      description:
        "selectedId 和 expandedIds 由父组件控制，配合 onSelect / onExpandedChange 更新，可一键展开或收起全部。",
      render: <TreeControlledDemo />,
      code: exampleSources["tree/controlled"],
    },
    {
      id: "links",
      title: "Links",
      description:
        "叶子项传 href 会渲染为锚点，同时保留选中回调；父项仍用按钮展开。",
      render: <TreeLinksDemo />,
      code: exampleSources["tree/links"],
    },
  ],
  anatomy: `<Tree
  items={items}
  defaultSelectedId="introduction"
  defaultExpandedIds={["start"]}
  aria-label="Documentation pages"
>
  {/* items 由 TreeItem 数组提供 */}
</Tree>`,
  props: [
    {
      part: "Tree",
      props: [
        {
          name: "items",
          type: "TreeItem[]",
          description: "必填。树的节点数组，每项可带 children。",
        },
        {
          name: "selectedId / defaultSelectedId",
          type: "string",
          description: "受控或非受控的选中项 id。",
        },
        {
          name: "onSelect",
          type: "(item: TreeItem) => void",
          description: "点击行时触发；禁用的项不会触发。",
        },
        {
          name: "expandedIds / defaultExpandedIds",
          type: "string[]",
          description:
            "受控或非受控的展开项 id 列表；不传时读取每项的 defaultOpen。",
        },
        {
          name: "onExpandedChange",
          type: "(ids: string[]) => void",
          description: "展开/收起或方向键切换时触发新的展开 id 列表。",
        },
        {
          name: "className",
          type: "string",
          description: "只接受布局类，例如宽度和 gap。",
        },
      ],
    },
    {
      part: "TreeItem",
      props: [
        {
          name: "id",
          type: "string",
          description: "必填。唯一标识，用于选中和展开状态。",
        },
        {
          name: "label",
          type: "ReactNode",
          description: "必填。行文本；应保持简短以配合 truncate。",
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "可选的前置图标。",
        },
        {
          name: "href",
          type: "string",
          description: "叶子项传 href 时渲染为链接；有 children 的项忽略 href。",
        },
        {
          name: "children",
          type: "TreeItem[]",
          description: "子节点；存在时渲染为可展开分组。",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          description: "非受控模式下默认展开该分组。",
        },
        {
          name: "actions",
          type: "ReactNode",
          description: "行尾操作区，只在 hover 或内部聚焦时显示。",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "禁用整行及展开交互。",
        },
      ],
    },
  ],
  keys: [
    { keys: "ArrowDown / ArrowUp", action: "在可见行之间移动焦点" },
    { keys: "Home / End", action: "跳到首行 / 末行" },
    { keys: "ArrowRight", action: "展开当前聚焦的分组" },
    { keys: "ArrowLeft", action: "收起当前聚焦的分组" },
    { keys: "Enter / Space", action: "激活当前行（选中、展开或导航）" },
  ],
  stylingHooks: [
    { name: 'data-slot="tree"', description: "根 ul 元素，带 role=\"tree\"。" },
    { name: "data-tree-row", description: "每个可交互行（按钮或链接）。" },
    { name: "data-tree-id", description: "行对应的 item id，键盘展开/收起依赖它。" },
    { name: 'role="treeitem"', description: "行外层 li，带 aria-selected / aria-expanded。" },
    { name: 'role="group"', description: "子节点 ul。" },
    { name: "group/row", description: "行级 group，用于 hover 显示 actions。" },
  ],
  classNameContract: [
    {
      part: "Tree",
      accepts: "width, max-width, gap, margin, grid placement",
      guidance: "负责纵向列表布局；背景、圆角和内边距由外层容器组合。",
    },
    {
      part: "TreeItem label / icon / actions",
      accepts: "不接收 className；通过渲染元素自行控制",
      guidance: "图标会自动缩放到 16px；行高、内边距和选中背景由组件决定。",
    },
  ],
  accessibility: [
    "给 Tree 传 aria-label 或 aria-labelledby 说明树的用途。",
    "Tree 内部维护 role=\"tree\"、role=\"treeitem\"、role=\"group\" 及 aria-expanded / aria-selected。",
    "请始终设置 defaultSelectedId 或受控 selectedId，保证有一个行处于 tabIndex=0，键盘可以进入树。",
    "带 children 的行用按钮展开；传 href 的叶子行渲染为真实链接，保留原生导航语义。",
  ],
  gotchas: [
    "selectedId 和 expandedIds 都是受控模式：一旦传入，内部交互只通过回调通知，必须在父组件回写状态。",
    "未设置选中项时所有行都是 tabIndex=-1，键盘用户无法 Tab 进入；至少提供 defaultSelectedId。",
    "defaultOpen 只对含 children 的项生效；传 defaultExpandedIds 时会覆盖它。",
    "Tree 没有 typeahead 文本搜索；行数很长时配合筛选或折叠使用。",
  ],
  patterns: [
    {
      title: "Navigation sidebar",
      description: "把 Tree 放进侧栏表面，显示当前页面并保留展开层级。",
      render: <TreeNavigationSidebarDemo />,
      code: exampleSources["tree/navigation-sidebar"],
    },
  ],
})
