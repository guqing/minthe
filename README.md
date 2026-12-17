# Minthe

Mintlify Mentha 设计系统的 shadcn 组件库。行为层用 [Base UI](https://base-ui.com/)，样式用 Tailwind CSS v4 和 Mentha 的语义 token。

名字来自希腊神话中的薄荷女神 Minthe——Mentha 的词源，也是 Mintlify 设计系统的同宗。

## 结构

```text
packages/theme           @minthe/theme：Mentha 原始 scale、shadcn 语义别名、字体、主题生成
packages/ui              @minthe/ui：基础组件、写作台 blocks 与 registry 条目
packages/ui/registry*.json  shadcn registry 分组条目（合并为根 registry.json）
packages/eslint-plugin   @minthe/eslint-plugin：no-restyle 等 5 条规则
apps/docs                Next.js 文档、实时预览、llms.txt 和 registry 托管
apps/parity              Mintlify dashboard 复刻页与 Playwright 视觉/交互回归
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

- `/docs`：Introduction、Get started（Install / How it works / For agents）、12 个 Foundations 和 Mintlify 的 59 个组件，每页都有 Markdown 版本。
- `/llms.txt`、`/llms-full.txt`：给 agent 的文档索引和合集。
- `/docs/get-started/install`、`/docs/get-started/for-agents`：registry 安装步骤、仓库规则、ESLint 配置和 llms.txt 用法。
- `/docs/components/<slug>.md`、`/docs/foundations/<slug>.md`：页面 Markdown。

## 给消费方

```bash
pnpm dlx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json
pnpm dlx shadcn@latest add @minthe/button
pnpm dlx shadcn@latest add @minthe/accordion
```

```css
@import "tailwindcss";
@import "@minthe/theme/index.css";
```

组件只使用 shadcn 语义 token（`background`、`foreground`、`card`、`popover`、`primary`、`secondary`、`muted`、`accent`、`destructive`、`border`、`input`、`ring`、`sidebar-*`）。Mentha 的原始 scale 只存在于 `packages/theme/src/tokens.css`，不要直接引用。

## 规则

- 行为层只用 Base UI 1.9.0，不引入 Radix、`@ui-sdk/react` 或第二套 headless 库。
- `render` 换元素；不是 `<button>` 时加 `nativeButton={false}`。
- `className` 只接受布局类；视觉重设走 `variant` / `size` / `surface` / `shape`。
- 每个组件有测试、registry item、docs 页和 axe 覆盖。

## 非目标

这一版是组件库和设计系统，不是真实发布服务。sujian 的页面数据、S3 和 MDX 编译不在范围内。
