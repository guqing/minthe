import { CodeBlock } from "@/components/code-block"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { generatedComponentManifest } from "@/content/generated-component-manifest"
import { registrySections } from "@/content/page-sections"
import { registryDescription } from "@/content/reference-content"
import {
  registryGroups,
  registryItemCount,
  registryOtherCount,
} from "@/utils/registry-summary"

const install = `pnpm dlx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json
pnpm dlx shadcn@latest add @minthe/button`

const css = `@import "tailwindcss";
@import "@minthe/theme/index.css";`

export default function RegistryPage() {
  return (
    <DocsPageShell toc={[...registrySections]}>
      <PageHeader
        eyebrow="Get started"
        title="Registry"
        description={registryDescription}
        copyPage={{
          markdownUrl: "/docs/settings/registry.md",
          pageUrl: "/docs/settings/registry",
        }}
      />

      <section className="flex flex-col gap-3">
        <Heading as="h2" id="item-groups">
          Item groups
        </Heading>
        <p className="text-body text-muted-foreground">
          registry 清单共{" "}
          <span className="text-foreground">{registryItemCount}</span> 个
          item，按 <code className="font-mono">type</code> 分组：
        </p>
        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-weak">
          <table className="w-full text-left text-body">
            <thead className="bg-muted text-meta text-muted-foreground">
              <tr>
                <th scope="col" className="px-3 py-2">
                  Type
                </th>
                <th scope="col" className="px-3 py-2">
                  Group
                </th>
                <th scope="col" className="px-3 py-2">
                  Count
                </th>
                <th scope="col" className="px-3 py-2">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {registryGroups.map((group) => (
                <tr key={group.type} className="border-t border-border">
                  <td className="px-3 py-2 font-mono text-code-sm whitespace-nowrap text-foreground">
                    {group.type}
                  </td>
                  <td className="px-3 py-2">{group.label}</td>
                  <td className="px-3 py-2 font-mono text-code-sm">
                    {group.count}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {group.description}
                  </td>
                </tr>
              ))}
              {registryOtherCount > 0 ? (
                <tr className="border-t border-border">
                  <td className="px-3 py-2 font-mono text-code-sm">other</td>
                  <td className="px-3 py-2">Other</td>
                  <td className="px-3 py-2 font-mono text-code-sm">
                    {registryOtherCount}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    其他类型条目。
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <p className="text-body text-muted-foreground">
          文档侧的生成清单（
          <code className="font-mono">generated-component-manifest.ts</code>）
          当前收录{" "}
          <span className="text-foreground">
            {generatedComponentManifest.length}
          </span>{" "}
          个组件文档页；旧的{" "}
          <code className="font-mono">componentManifest</code>{" "}
          仍列出 Button、Input 等早期表单控件，两者在文档路由里按 slug 合并。
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <Heading as="h2" id="add-namespace">
          1. Add the namespace
        </Heading>
        <CodeBlock code={install} language="bash" />
        <p className="text-body text-muted-foreground">
          本地开发时把域名换成 <code className="font-mono">http://localhost:3000</code>。
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <Heading as="h2" id="import-theme">
          2. Import the theme once
        </Heading>
        <CodeBlock code={css} language="css" />
        <p className="text-body text-muted-foreground">
          theme 包提供 Tailwind v4 的 @theme 字号、语义颜色和 Inter / Paper
          Mono 字体。不要在应用里再写一份 token。
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <Heading as="h2" id="verify">
          3. Verify
        </Heading>
        <CodeBlock
          code={`pnpm dlx shadcn@latest add @minthe/button --dry-run
pnpm type-check
pnpm build`}
          language="bash"
        />
      </section>

      <PrevNext
        prev={{ title: "Changelog", href: "/docs/changelog" }}
        next={{ title: "Color", href: "/docs/foundations/color" }}
      />
    </DocsPageShell>
  )
}
