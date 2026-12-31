# @minthe-ui/theme

Minthe design tokens, Tailwind CSS v4 theme entry points, and runtime theme
generation.

## Install

```bash
pnpm add @minthe-ui/theme@0.0.1-alpha.1
```

## CSS entry points

- `@minthe-ui/theme/index.css` imports Tailwind CSS plus the Minthe tokens,
  fonts, and semantic variables.
- `@minthe-ui/theme/theme.css` contains the Minthe tokens, fonts, and semantic
  variables without importing Tailwind CSS.
- `@minthe-ui/theme/tokens.css` and `@minthe-ui/theme/fonts.css` are also
  available separately.

```css
@import "@minthe-ui/theme/index.css";
```

## Brand themes

Build a brand theme with `createTheme` and serialize it with `themeToCss`:

```ts
import { createTheme, themeToCss } from "@minthe-ui/theme/theming";

const css = themeToCss(createTheme({ brand: { light: "#3e63dd" } }));
```

Apply the generated CSS and set `data-minthe-theme` on the root element. The
theme generates `--brand`, `--brand-foreground`, `--ring`, and `--selection`
variables with contrast checks. `theme.css` applies `--selection` in
`::selection` with `--text-selection`.

## License

MIT
