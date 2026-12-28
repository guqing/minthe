import plugin from "./index.mjs"

const oxlintPlugin = {
  meta: { name: "minthe" },
  rules: plugin.rules,
}

export const preset = {
  jsPlugins: [
    { name: "minthe", specifier: "@minthe-ui/eslint-plugin/oxlint" },
  ],
  rules: {
    "minthe/no-restyle": "error",
    "minthe/icon-button-needs-label": "error",
    "minthe/no-onclick-navigation": "error",
    "minthe/no-loading-and-disabled": "error",
    "minthe/no-list-child-spacing": "error",
  },
}

export default oxlintPlugin
