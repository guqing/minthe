# @minthe-ui/ui

Accessible React components built on [Base UI](https://base-ui.com/) and
Tailwind CSS v4, styled with Minthe semantic tokens.

## Install

```bash
pnpm add @minthe-ui/ui@0.0.1-alpha.0
```

Add the stylesheet once in your global CSS:

```css
@import "@minthe-ui/ui/tailwind.css";
```

If your app already imports Tailwind CSS, use the theme entry and source hint
instead:

```css
@import "tailwindcss";
@import "@minthe-ui/theme/theme.css";
@source "../node_modules/@minthe-ui/ui/dist";
```

## Usage

Import each component from its own entry point:

```tsx
import { Button } from "@minthe-ui/ui/button";

export function Actions() {
  return <Button variant="primary">Save</Button>;
}
```

Blocks live under `@minthe-ui/ui/blocks/<name>`. `@minthe-ui/ui/cn` and
`@minthe-ui/ui/utils` export the configured `cn` helper. The
`@minthe-ui/ui/tailwind.css` entry loads Tailwind CSS, the Minthe theme, fonts,
and the `@source` rule for the package's compiled styles.

Requires React 18 or 19.

## License

MIT
