import { Badge } from "@minthe/ui/badge"
import { CodeBlock } from "@/components/code-block"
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

export default function ForAgentsPage() {
  return (
    <article className="flex flex-col gap-10 pb-16">
      <header className="flex flex-col gap-3">
        <Badge variant="secondary" size="small">
          Getting started
        </Badge>
        <h1 className="text-title">For agents</h1>
        <p className="max-w-2xl text-body-lg text-muted-foreground">
          {forAgentsDescription}
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading">AGENTS.md 规则</h2>
        <p className="text-body text-muted-foreground">
          仓库根目录的 <code className="font-mono">AGENTS.md</code>{" "}
          是 agent 的入口。开始写 UI 前先确认这些边界：
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground">
          {agentsFileRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading">ESLint 插件</h2>
        <p className="text-body text-muted-foreground">
          <code className="font-mono">@minthe/eslint-plugin</code>{" "}
          把 Minthe 的约定变成可自动修复的 lint 错误。报错信息会说明组件接受什么，agent
          按提示改自己的代码，不要 fork 或绕过组件。
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-body">
            <thead className="bg-muted text-meta text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Rule</th>
                <th className="px-3 py-2 font-medium">捕获的问题</th>
              </tr>
            </thead>
            <tbody>
              {agentLintRules.map((rule) => (
                <tr key={rule.name} className="border-t border-border">
                  <td className="whitespace-nowrap px-3 py-2 font-mono text-code-sm">
                    {rule.name}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {rule.catches}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-heading">Flat config 示例</h2>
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
        <h2 className="text-heading">通过 llms.txt 阅读文档</h2>
        <p className="text-body text-muted-foreground">
          每个页面都有 Markdown 版本，保留 Install、Examples、Anatomy、Props
          等完整结构，不需要浏览器或 HTML 解析。
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-left text-body">
            <thead className="bg-muted text-meta text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">地址</th>
                <th className="px-3 py-2 font-medium">返回内容</th>
              </tr>
            </thead>
            <tbody>
              {agentDocEndpoints.map((endpoint) => (
                <tr key={endpoint.path} className="border-t border-border">
                  <td className="whitespace-nowrap px-3 py-2 font-mono text-code-sm">
                    {endpoint.path}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {endpoint.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
        <h2 className="text-heading">工作顺序</h2>
        <ol className="flex list-decimal flex-col gap-2 pl-5 text-body text-muted-foreground">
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
    </article>
  )
}
