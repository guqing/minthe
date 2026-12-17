import { Badge } from "@minthe/ui/badge"

const install = `pnpm dlx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json
pnpm dlx shadcn@latest add @minthe/button`

const css = `@import "tailwindcss";
@import "@minthe/theme/index.css";`

export default function RegistryPage() {
  return (
    <article className="flex flex-col gap-8 pb-16">
      <header className="flex flex-col gap-3">
        <Badge variant="secondary" size="small">
          Settings
        </Badge>
        <h1 className="text-title">Registry</h1>
        <p className="max-w-2xl text-body-lg text-muted-foreground">
          Minthe 通过 shadcn registry 分发。消费方只安装用到的组件；源码落在
          自己的 components/ui 和 lib 里。
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-heading">1. Add the namespace</h2>
        <pre className="overflow-x-auto rounded-md border border-border bg-card px-3 py-2 font-mono text-code-sm text-muted-foreground">
          <code>{install}</code>
        </pre>
        <p className="text-body text-muted-foreground">
          本地开发时把域名换成 <code className="font-mono">http://localhost:3000</code>。
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-heading">2. Import the theme once</h2>
        <pre className="overflow-x-auto rounded-md border border-border bg-card px-3 py-2 font-mono text-code-sm text-muted-foreground">
          <code>{css}</code>
        </pre>
        <p className="text-body text-muted-foreground">
          theme 包提供 Tailwind v4 的 @theme 字号、语义颜色和 Inter / Paper
          Mono 字体。不要在应用里再写一份 token。
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-heading">3. Verify</h2>
        <pre className="overflow-x-auto rounded-md border border-border bg-card px-3 py-2 font-mono text-code-sm text-muted-foreground">
          <code>{`pnpm dlx shadcn@latest add @minthe/button --dry-run
pnpm type-check
pnpm build`}</code>
        </pre>
      </section>
    </article>
  )
}
