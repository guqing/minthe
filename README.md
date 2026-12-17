# Minthe

Mintlify Mentha 设计系统的 shadcn 组件库。行为层用 [Base UI](https://base-ui.com/)，样式用 Tailwind CSS v4 和 Mentha 的语义 token。

名字来自希腊神话中的薄荷女神 Minthe——Mentha 的词源，也是 Mintlify 设计系统的同宗。

## 结构

```text
packages/theme    @minthe/theme：Mentha 原始 scale、shadcn 语义别名、字体、主题生成
packages/ui       @minthe/ui：59 个组件和写作台 blocks 的源码
packages/*/registry.json  shadcn registry 条目（theme / ui / blocks）
packages/eslint-plugin  @minthe/eslint-plugin：no-restyle 等规则
apps/docs         Next.js 文档、实时预览和 registry 托管
apps/parity       Playwright 视觉回归与交互回归
tests/fixtures    从本地 registry 安装的消费方冒烟工程
```

## 开发

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm type-check
pnpm test
pnpm build
pnpm build:registry
node scripts/lint.mjs   # 如果 pnpm 的脚本进程被系统内存限制杀掉，用这个直接跑
```

## 给消费方

```bash
pnpm dlx shadcn@latest registry add @minthe=https://<domain>/r/{name}.json
pnpm dlx shadcn@latest add @minthe/button
```

```css
@import "@minthe/theme/index.css";
```

组件只使用 shadcn 语义 token（`background`、`foreground`、`card`、`popover`、`primary`、`secondary`、`muted`、`accent`、`destructive`、`border`、`input`、`ring`、`sidebar-*`）。Mentha 的原始 scale 只存在于 `packages/theme/src/tokens.css`，不要直接引用。

## 非目标

这一版是组件库和设计系统，不是真实发布服务。sujian 原型的页面数据、S3 和 MDX 编译不在范围内。
