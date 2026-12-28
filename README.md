# Minthe

基于 [Base UI](https://base-ui.com/) 与 Tailwind CSS v4 的 shadcn 组件库：语义 token、可访问的交互组件、实时预览文档和 shadcn registry。

名字来自希腊神话中的薄荷女神 Minthe。标志是两片宽阔薄荷叶沿曲线中缝相接的双叶徽记：左叶翠绿渐变、右叶更亮，深色界面使用发光薄荷渐变；构造与标注见 `DESIGN.md`。

## 结构

```text
packages/theme           @minthe-ui/theme：原始 scale、shadcn 语义别名、字体、主题生成
packages/ui              @minthe-ui/ui：基础组件、写作台 blocks 与 registry 条目
packages/ui/registry*.json  shadcn registry 分组条目（合并为根 registry.json）
packages/eslint-plugin   @minthe-ui/eslint-plugin：no-restyle 等 5 条规则（ESLint 插件 + Oxlint preset）
apps/docs                Next.js 文档、实时预览、llms.txt 和 registry 托管
apps/parity              dashboard 原型页与 Playwright 视觉/交互回归
tests/fixtures/consumer  从本地 registry 安装的消费方冒烟工程
```

## 开发

```bash
pnpm install
pnpm dev            # docs: http://localhost:3000
pnpm type-check
pnpm test
pnpm build          # 构建 registry 和 docs
pnpm build:registry # 合并 registry 分组、shadcn build、registry 校验
pnpm check:registry
pnpm test:e2e       # Playwright：parity 页面、axe、视觉基线、docs 冒烟
pnpm test:a11y
node scripts/lint.mjs   # 如果 pnpm 的脚本进程被系统内存限制杀掉，用这个直接跑
```

## 文档

- `/docs`：Introduction、Get started（Install / How it works / For agents）、12 个 Foundations 和 59 个组件，每页都有 Markdown 版本。
- `/llms.txt`、`/llms-full.txt`：给 agent 的文档索引和合集。
- `/docs/get-started/install`、`/docs/get-started/for-agents`：npm 包安装、CSS 入口、根布局、仓库规则、Oxlint / ESLint 配置和 llms.txt 用法。
- `/docs/components/<slug>.md`、`/docs/foundations/<slug>.md`：页面 Markdown；`/agents/index.md` 汇总给 agent 的页面。

## 给消费方

npm 包（`@minthe-ui/ui`、`@minthe-ui/theme`、`@minthe-ui/eslint-plugin`）：

```bash
pnpm add @minthe-ui/ui@0.0.1-alpha.0
```

```css
@import "@minthe-ui/ui/tailwind.css";
```

```bash
pnpm build:packages   # 编译 @minthe-ui/theme 与 @minthe-ui/ui 到 dist
```

也可以从 shadcn registry 安装：

```bash
pnpm dlx shadcn@latest registry add @minthe-ui=https://<domain>/r/{name}.json
pnpm dlx shadcn@latest add @minthe-ui/button
pnpm dlx shadcn@latest add @minthe-ui/accordion
```

组件只使用 shadcn 语义 token（`background`、`foreground`、`card`、`popover`、`primary`、`secondary`、`muted`、`accent`、`destructive`、`border`、`input`、`ring`、`sidebar-*`）。Minthe 的原始 scale 只存在于 `packages/theme/src/tokens.css`，不要直接引用。

## 规则

- 行为层只用 Base UI 1.9.0，不引入 Radix、`@ui-sdk/react` 或第二套 headless 库。
- `render` 换元素；不是 `<button>` 时加 `nativeButton={false}`。
- `className` 只接受布局类；视觉重设走 `variant` / `size` / `surface` / `shape`。
- 每个组件有测试、registry item、docs 页和 axe 覆盖。

## 非目标

这一版是组件库和设计系统，不是托管服务；原型页面数据、S3 和 MDX 编译不在范围内。

## License

MIT
