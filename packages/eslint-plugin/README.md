# @minthe-ui/eslint-plugin

ESLint plugin and Oxlint preset for enforcing Minthe component usage rules.

## Oxlint

Add the Minthe preset to your Oxlint config:

```ts
import { preset } from "@minthe-ui/eslint-plugin/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [preset] });
```

The preset enables:

- `minthe/no-restyle`: rejects visual classes on parts whose `className`
  contract only accepts layout classes
- `minthe/icon-button-needs-label`: requires a name on icon-only `Button`
- `minthe/no-onclick-navigation`: flags a `Button` whose click handler only
  navigates
- `minthe/no-loading-and-disabled`: flags `loading` and `disabled` together on
  the same `Button`
- `minthe/no-list-child-spacing`: rejects margin classes on Menu, Context menu,
  Select, and Combobox row children or triggers

## ESLint

```js
import minthe from "@minthe-ui/eslint-plugin";

export default [
  {
    plugins: { minthe },
    rules: {
      "minthe/no-restyle": "error",
      "minthe/icon-button-needs-label": "error",
      "minthe/no-onclick-navigation": "error",
      "minthe/no-loading-and-disabled": "error",
      "minthe/no-list-child-spacing": "error",
    },
  },
];
```

Requires ESLint 9 or later when used with ESLint. The plugin's manifest is also
published at `@minthe-ui/eslint-plugin/manifest.json`.

## License

MIT
