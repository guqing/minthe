# Minthe

Mintlify Mentha 设计系统的 shadcn 组件库。行为层是 Base UI 1.9.0，样式是 Tailwind CSS v4 + Mentha 语义 token。

## 规则

- 组件源码在 `packages/ui/src/components/ui`，组合块在 `packages/ui/src/components/blocks`；不要在其他目录手写组件副本。
- 只在 `packages/ui` 里 import `@base-ui/react`。`apps/docs` 和消费方只通过 `@minthe/ui/*` 使用组件。
- 颜色、圆角、阴影、字号只使用 `packages/theme/src/theme.css` 暴露的语义 token；不要写 hex，也不要直接引用 `--surface-main-*`、`--text-main-*`、`--icon-main-*`、`--stroke-main-*`。
- 复合组件用 shadcn 扁平导出（`Dialog`、`DialogTrigger`、`DialogContent`、`DialogTitle`、`DialogClose`），不暴露 `.Root` / `.Item`。
- 换元素用 Base UI 的 `render` prop，不用 `asChild`；`render` 不是 `<button>` 时加 `nativeButton={false}`。
- 每个 part 带 `data-slot`；需要组件级选择器时加 `data-component`，不要覆盖 `data-slot`。
- `className` 只接受布局类（宽度、margin、position、grid、`scroll-mt-*`、`cursor-*`）。视觉重设必须走 `variant` / `size` / `surface` 等 prop。
- 新增组件前先读 `DESIGN.md` 的 token 和 API 约定；新增 token 先改 `tokens.css`，再加语义别名。
- 每个组件都要有 registry item、docs 页、交互测试和 axe 检查；参考 `DESIGN.md` 的 Definition of Done。
- 不引入 Radix、`@ui-sdk/react` 或第二套 headless 库。ui-sdk 只作为未来评估。

## 验证

```bash
pnpm lint
pnpm type-check
pnpm test
pnpm build
pnpm build:registry
pnpm test:e2e
```

如果 `pnpm lint` 的脚本进程被系统内存限制杀掉，直接跑 `node scripts/lint.mjs`；它和 lint 脚本等价。

提交前不要跳过失败的测试；如果 API 只能通过 beta 行为实现，先报告缺口，不要私自 fork 组件。
