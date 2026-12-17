import Link from "next/link"
import { Badge } from "@minthe/ui/badge"
import { Button } from "@minthe/ui/button"
import { componentManifest } from "@/content/component-manifest"

export default function DocsPage() {
  return (
    <article className="flex flex-col gap-8 pb-16">
      <header className="flex flex-col gap-3">
        <Badge variant="secondary" size="small">
          Introduction
        </Badge>
        <h1 className="text-title">Minthe</h1>
        <p className="max-w-2xl text-body-lg text-muted-foreground">
          Mintlify Mentha 设计系统的 shadcn 组件库。行为层是 Base UI 1.9.0，
          样式是 Tailwind CSS v4 和 Mentha 语义 token。
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="base"
            render={<Link href="/docs/components/button" />}
            nativeButton={false}
          >
            Start with Button
          </Button>
          <Button
            variant="secondary"
            size="base"
            render={<Link href="/docs/settings/registry" />}
            nativeButton={false}
          >
            Install from registry
          </Button>
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-heading">Components</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {componentManifest.map((component) => (
            <Link
              key={component.slug}
              href={`/docs/components/${component.slug}`}
              className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-2 text-body text-foreground shadow-weak transition-colors hover:bg-card-hover"
            >
              <span>{component.title}</span>
              <span className="font-mono text-meta-sm text-muted-foreground">
                @minthe/{component.slug}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-heading">Principles</h2>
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
      </section>
    </article>
  )
}
