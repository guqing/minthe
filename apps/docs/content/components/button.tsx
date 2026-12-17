import { ButtonPlayground } from "@/components/playgrounds/button"
import { Plus } from "lucide-react"
import { Button } from "@minthe/ui/button"
import { ButtonDemo } from "@/components/examples/phase1-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "button",
  title: "Button",
  description:
    "Mentha 的唯一按钮原语：label、可选图标、loading 状态和六种强调层级。导航用 render 换成链接，不要用 onClick 跳转。",
  group: "Form controls",
  playground: <ButtonPlayground />,
  examples: [
    {
      id: "variants",
      title: "Variants",
      description:
        "按强调层级选 variant，不按颜色选。一个屏幕只放一个 primary。",
      render: <ButtonDemo />,
      code: `<Button variant="primary" size="base">Publish</Button>
<Button variant="secondary" size="base">Preview</Button>
<Button variant="ghost" size="base">Cancel</Button>`,
    },
    {
      id: "loading",
      title: "Loading",
      description:
        "loading 保留焦点并设置 aria-busy；不要在图标槽里手动塞 Spinner。",
      render: (
        <Button variant="primary" size="base" loading>
          Save
        </Button>
      ),
      code: `<Button variant="primary" size="base" loading>
  Save
</Button>`,
    },
    {
      id: "link",
      title: "Link",
      description:
        "需要导航时用 render 换成锚点或路由 Link，并传 nativeButton={false}。",
      render: (
        <Button
          variant="secondary"
          size="base"
          render={<a href="#examples" />}
          nativeButton={false}
        >
          Open docs
        </Button>
      ),
      code: `<Button
  variant="secondary"
  size="base"
  render={<Link href="/docs" />}
  nativeButton={false}
>
  Open docs
</Button>`,
    },
  ],
  anatomy: `<Button variant="primary" size="base" iconLeft={<Plus />}>
  New page
</Button>`,
  props: [
    {
      part: "Button",
      props: [
        {
          name: "variant",
          type: '"primary" | "brand" | "secondary" | "tertiary" | "ghost" | "destructive"',
          description: "必填。按强调层级选择。",
        },
        {
          name: "size",
          type: '"base" | "small"',
          description: "必填。base 高 32px，small 高 28px。",
        },
        {
          name: "shape",
          type: '"default" | "square"',
          default: '"default"',
          description: "square 时宽度等于高度，图标按钮要配 aria-label。",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description: "换元素；不是 <button> 时加 nativeButton={false}。",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "禁用态，50% 不透明度。",
        },
        {
          name: "focusableWhenDisabled",
          type: "boolean",
          default: "false",
          description: "禁用时仍可聚焦，配合 aria-describedby 说明原因。",
        },
      ],
    },
  ],
  keys: [
    { keys: "Enter / Space", action: "触发点击" },
    { keys: "Tab", action: "聚焦 / 离开按钮" },
  ],
  stylingHooks: [
    { name: "data-slot=\"button\"", description: "根元素。" },
    { name: "data-component=\"button\"", description: "组件级选择器。" },
    { name: "data-disabled", description: "禁用态。" },
    { name: "focus-visible:shadow-focus-ring", description: "1px 内环 + 2px 外环。" },
  ],
  classNameContract: [
    {
      part: "Button",
      accepts: "placement, width, justify-start, tabular-nums, cursor-*, after:*",
      guidance:
        "只改布局和宽度。颜色、圆角、内边距和高度由 variant / size / shape 决定。",
    },
  ],
  accessibility: [
    "图标按钮必须提供 aria-label；可见文字不要换掉，用 aria-label 保持名称稳定。",
    "loading 时设置 aria-busy，并保留焦点；不要和 disabled 同时由同一个标志驱动。",
    "导航用 render 换成锚点或 Link，保留 href；不要用 onClick 跳转。",
  ],
  gotchas: [
    "loading 和 disabled 不要同时使用；需要禁用原因时用 focusableWhenDisabled + aria-describedby。",
    "不要在 Button 里手动给图标加 size 或 color 类，Button 会统一设置 16px 和 currentColor。",
    "square 只用于图标按钮；带文字的按钮用默认 shape。",
  ],
  patterns: [
    {
      title: "Toolbar action",
      description: "工具栏里的 quiet 按钮用 ghost + small，主操作保留 primary。",
      render: (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="small" shape="square" aria-label="More actions">
            <Plus />
          </Button>
          <Button variant="primary" size="base">
            Publish
          </Button>
        </div>
      ),
      code: `<Button variant="ghost" size="small" shape="square" aria-label="More actions">
  <Plus />
</Button>
<Button variant="primary" size="base">Publish</Button>`,
    },
  ],
})
