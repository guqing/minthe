import Link from "next/link"
import { ArrowRight, Bot, Palette, Puzzle, Terminal } from "lucide-react"
import {
  Card,
  CardDescription,
  CardMedia,
  CardTitle,
} from "@minthe/ui/card"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { docsHomeSections } from "@/content/page-sections"
import { introductionDescription } from "@/content/reference-content"

function WhereToGoCard({
  href,
  title,
  description,
  icon,
  visual,
}: {
  href: string
  title: string
  description: string
  icon: React.ReactNode
  visual: React.ReactNode
}) {
  return (
    <Card className="gap-3">
      <CardMedia className="flex h-24 items-center justify-center p-4">
        {visual}
      </CardMedia>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-icon [&_svg]:size-3.5">
            {icon}
          </span>
          <CardTitle href={href} stretched className="text-heading-sm">
            {title}
          </CardTitle>
        </div>
        <CardDescription className="text-body">{description}</CardDescription>
      </div>
    </Card>
  )
}

export default function DocsPage() {
  return (
    <DocsPageShell toc={[...docsHomeSections]}>
      <PageHeader
        eyebrow="Get started"
        title="Minthe"
        description={introductionDescription}
        copyPage={{ markdownUrl: "/docs.md", pageUrl: "/docs" }}
      />

      <section className="flex flex-col gap-4">
        <p className="max-w-prose text-body text-muted-foreground">
          Minthe 把 Mintlify Mentha 的设计语言做成可安装的 shadcn 组件：行为层只有
          Base UI 1.9.0，样式层是 Tailwind CSS v4 和 Mentha 语义 token。组件源码通过
          registry 复制到你的项目里，文档和组件使用同一套 token。
        </p>
        <Heading as="h2" id="where-to-go">
          Where to go
        </Heading>
        <div className="grid gap-3 sm:grid-cols-2">
          <WhereToGoCard
            href="/docs/settings/registry"
            title="Install registry"
            description="添加 @minthe 命名空间，导入一次 theme，然后按组件安装源码。"
            icon={<Terminal />}
            visual={
              <code className="rounded-md bg-card px-2.5 py-1.5 font-mono text-code-sm text-foreground shadow-weak">
                pnpm dlx shadcn add @minthe/button
              </code>
            }
          />
          <WhereToGoCard
            href="/docs/for-agents"
            title="For agents"
            description="AGENTS.md 规则、ESLint 插件和 llms.txt，让 agent 直接读取页面 Markdown。"
            icon={<Bot />}
            visual={
              <span className="flex items-center gap-2 font-mono text-code-sm text-foreground">
                <span className="rounded-md bg-card px-2 py-1 shadow-weak">
                  /llms.txt
                </span>
                <span className="rounded-md bg-card px-2 py-1 shadow-weak">
                  AGENTS.md
                </span>
              </span>
            }
          />
          <WhereToGoCard
            href="/docs/foundations/color"
            title="Foundations"
            description="颜色、字体、圆角和阴影的语义 token、实时色板与视觉样本。"
            icon={<Palette />}
            visual={
              <span className="flex items-center gap-1.5">
                <span className="size-7 rounded-md border border-border bg-background" />
                <span className="size-7 rounded-md border border-border bg-card" />
                <span className="size-7 rounded-md border border-border bg-muted" />
                <span className="size-7 rounded-md border border-border bg-brand" />
              </span>
            }
          />
          <WhereToGoCard
            href="/docs/components"
            title="Components"
            description="按分类浏览全部组件，每个页面都有交互 playground、示例和 Props。"
            icon={<Puzzle />}
            visual={
              <code className="rounded-md bg-card px-2.5 py-1.5 font-mono text-code-sm text-foreground shadow-weak">
                {'<Dialog.Popup />'}
              </code>
            }
          />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <Heading as="h2" id="principles">
          Principles
        </Heading>
        <ul className="flex flex-col gap-2 text-body text-muted-foreground">
          <li>
            <span className="text-foreground">组件只使用语义 token。</span>
            原始 Mentha scale 只存在于 packages/theme/src/tokens.css。
          </li>
          <li>
            <span className="text-foreground">行为层只有 Base UI。</span>
            不引入 Radix 或第二套 headless 库。
          </li>
          <li>
            <span className="text-foreground">className 只做布局。</span>
            视觉重设走 variant、size、surface 或 shape。
          </li>
        </ul>
        <p className="text-body text-muted-foreground">
          从{" "}
          <Link
            href="/docs/components/button"
            className="inline-flex items-center gap-1 text-foreground underline underline-offset-2"
          >
            Button
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>{" "}
          开始，或者直接读{" "}
          <Link
            href="/llms.txt"
            className="text-foreground underline underline-offset-2"
          >
            /llms.txt
          </Link>
          。
        </p>
      </section>

      <PrevNext
        next={{ title: "Components", href: "/docs/components" }}
      />
    </DocsPageShell>
  )
}
