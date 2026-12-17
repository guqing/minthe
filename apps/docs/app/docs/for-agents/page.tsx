import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { CodeBlock } from "@/components/code-block"
import { forAgentsSections } from "@/content/page-sections"
import {
  agentDocEndpoints,
  agentLintRules,
  agentsFileRules,
  eslintFlatConfig,
  eslintRestyleAllowConfig,
  forAgentsDescription,
} from "@/content/reference-content"

export const metadata = {
  title: "For agents — Minthe",
  description: forAgentsDescription,
}

function DataTable({
  head,
  rows,
}: {
  head: string[]
  rows: React.ReactNode[][]
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-weak">
      <table className="w-full text-left text-body">
        <thead className="bg-muted text-meta text-muted-foreground">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-3 py-2">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-border">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-3 py-2 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function ForAgentsPage() {
  return (
    <DocsPageShell toc={[...forAgentsSections]}>
      <PageHeader
        eyebrow="Get started"
        title="For agents"
        description={forAgentsDescription}
        copyPage={{
          markdownUrl: "/docs/for-agents.md",
          pageUrl: "/docs/for-agents",
        }}
      />

      <section className="flex flex-col gap-4">
        <Heading as="h2" id="agents-md">
          AGENTS.md 规则
        </Heading>
        <p className="text-body text-muted-foreground">
          仓库根目录的 <code className="font-mono">AGENTS.md</code>{" "}
          是 agent 的入口。开始写 UI 前先确认这些边界：
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground marker:text-icon">
          {agentsFileRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <Heading as="h2" id="eslint-plugin">
          ESLint 插件
        </Heading>
        <p className="text-body text-muted-foreground">
          <code className="font-mono">@minthe/eslint-plugin</code>{" "}
          把 Minthe 的约定变成 lint 错误。报错信息会说明组件接受什么，agent
          按提示手动修改自己的代码，不要 fork 或绕过组件。
        </p>
        <DataTable
          head={["Rule", "捕获的问题"]}
          rows={agentLintRules.map((rule) => [
            <code
              key="name"
              className="font-mono text-code-sm whitespace-nowrap text-foreground"
            >
              {rule.name}
            </code>,
            <span key="catches" className="text-muted-foreground">
              {rule.catches}
            </span>,
          ])}
        />
      </section>

      <section className="flex flex-col gap-4">
        <Heading as="h2" id="flat-config">
          Flat config 示例
        </Heading>
        <p className="text-body text-muted-foreground">
          在 TypeScript 项目中把这段配置和项目已有的 parser 配置放在同一个 flat
          config 数组里即可。
        </p>
        <CodeBlock
          code={eslintFlatConfig}
          language="ts"
          title="eslint.config.mjs"
        />
        <p className="text-body text-muted-foreground">
          <code className="font-mono">minthe/no-restyle</code> 接受{" "}
          <code className="font-mono">allow</code>{" "}
          选项，用来放行少量额外的布局类：
        </p>
        <CodeBlock
          code={eslintRestyleAllowConfig}
          language="ts"
          title="eslint.config.mjs (allow)"
        />
      </section>

      <section className="flex flex-col gap-4">
        <Heading as="h2" id="llms-txt">
          通过 llms.txt 阅读文档
        </Heading>
        <p className="text-body text-muted-foreground">
          每个页面都有 Markdown 版本，保留 Install、Examples、Anatomy、Props
          等完整结构，不需要浏览器或 HTML 解析。
        </p>
        <DataTable
          head={["地址", "返回内容"]}
          rows={agentDocEndpoints.map((endpoint) => [
            <code
              key="path"
              className="font-mono text-code-sm whitespace-nowrap text-foreground"
            >
              {endpoint.path}
            </code>,
            <span key="description" className="text-muted-foreground">
              {endpoint.description}
            </span>,
          ])}
        />
        <CodeBlock
          code={`curl -fsSL http://localhost:3000/llms.txt
curl -fsSL http://localhost:3000/docs/components/button.md`}
          language="bash"
          title="Fetch docs"
        />
        <p className="text-body text-muted-foreground">
          本地开发地址是 <code className="font-mono">http://localhost:3000</code>；
          部署后换成站点域名。
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <Heading as="h2" id="workflow">
          工作顺序
        </Heading>
        <ol className="flex list-decimal flex-col gap-2 pl-5 text-body text-muted-foreground marker:text-icon">
          <li>
            先读 <code className="font-mono">AGENTS.md</code>{" "}
            和本页，确认使用 <code className="font-mono">@minthe/ui/*</code>
            ，不手写组件副本。
          </li>
          <li>
            从 <code className="font-mono">/llms.txt</code>{" "}
            找到需要的组件，再读取{" "}
            <code className="font-mono">/docs/components/&lt;slug&gt;.md</code>{" "}
            的 Props 和 className 合同。
          </li>
          <li>
            按 flat config 启用{" "}
            <code className="font-mono">@minthe/eslint-plugin</code>
            ，提交前修复所有规则报错。
          </li>
          <li>
            不要用视觉类覆盖组件样式；缺 prop 或 variant 时先报告缺口。
          </li>
        </ol>
      </section>

      <PrevNext
        prev={{ title: "Components", href: "/docs/components" }}
        next={{ title: "Changelog", href: "/docs/changelog" }}
      />
    </DocsPageShell>
  )
}
