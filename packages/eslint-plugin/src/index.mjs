import manifest from "./manifest.json" with { type: "json" }

const COMPONENTS = new Set(manifest.components)

function getAttribute(node, name) {
  if (!node.attributes) return null
  for (const attribute of node.attributes) {
    if (
      attribute.type === "JSXAttribute" &&
      attribute.name &&
      attribute.name.type === "JSXIdentifier" &&
      attribute.name.name === name
    ) {
      return attribute
    }
  }
  return null
}

function getStringValue(attribute) {
  if (!attribute || !attribute.value) return null
  if (attribute.value.type === "Literal") return String(attribute.value.value)
  if (attribute.value.type === "JSXExpressionContainer") {
    const expression = attribute.value.expression
    if (expression && expression.type === "Literal" && typeof expression.value === "string") {
      return expression.value
    }
  }
  return null
}

function getClassNameValue(node) {
  return getStringValue(getAttribute(node, "className"))
}

function getTagName(node) {
  if (!node || node.type !== "JSXOpeningElement") return null
  if (node.name.type === "JSXIdentifier") return node.name.name
  if (node.name.type === "JSXMemberExpression" && node.name.property) {
    return node.name.property.name
  }
  return null
}

function isMintheComponent(node) {
  const name = getTagName(node)
  return name ? COMPONENTS.has(name) : false
}

function tokenAllowed(token) {
  if (!token) return true
  if (token.startsWith("!") || token.includes("!")) return false
  return manifest.layoutClassPrefixes.some(
    (prefix) => token === prefix || token.startsWith(prefix)
  )
}

const noRestyle = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Only layout classes are allowed on Minthe components; visual changes go through props.",
    },
    schema: [
      {
        type: "object",
        properties: {
          allow: { type: "array", items: { type: "string" } },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      noRestyle:
        "className on {{component}} may only change layout (width, margin, position, grid, scroll-mt, cursor). Move visual classes to a wrapper or use variant/size props: {{classes}}",
    },
  },
  create(context) {
    const allow = new Set(context.options[0]?.allow ?? [])
    return {
      JSXOpeningElement(node) {
        if (!isMintheComponent(node)) return
        const className = getClassNameValue(node)
        if (!className) return
        const rejected = className
          .split(/\s+/)
          .filter(Boolean)
          .filter((token) => !allow.has(token) && !tokenAllowed(token))
        if (rejected.length === 0) return
        context.report({
          node,
          messageId: "noRestyle",
          data: {
            component: getTagName(node),
            classes: rejected.join(" "),
          },
        })
      },
    }
  },
}

const iconButtonNeedsLabel = {
  meta: {
    type: "problem",
    docs: {
      description: "Icon-only Minthe buttons must have aria-label or aria-labelledby.",
    },
    schema: [],
    messages: {
      needsLabel:
        "Icon-only button needs aria-label or aria-labelledby.",
    },
  },
  create(context) {
    return {
      JSXElement(node) {
        const opening = node.openingElement
        if (getTagName(opening) !== "Button") return
        const hasLabel =
          getAttribute(opening, "aria-label") || getAttribute(opening, "aria-labelledby")
        if (hasLabel) return

        const children = node.children.filter((child) => {
          if (child.type === "JSXText") return child.value.trim().length > 0
          return true
        })
        if (children.length !== 1) return
        const only = children[0]
        if (only.type === "JSXElement" || only.type === "JSXExpressionContainer") {
          // Expression containers can hold text; only flag when they contain a JSX element.
          if (
            only.type === "JSXExpressionContainer" &&
            only.expression.type !== "JSXElement" &&
            only.expression.type !== "JSXFragment"
          ) {
            return
          }
          context.report({ node: opening, messageId: "needsLabel" })
        }
      },
    }
  },
}

const noOnClickNavigation = {
  meta: {
    type: "problem",
    docs: {
      description:
        "A Minthe Button whose onClick only navigates should render as a link.",
    },
    schema: [],
    messages: {
      useLink:
        "Button onClick only navigates. Use render={<Link href=... />} nativeButton={false} instead.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (getTagName(node) !== "Button") return
        const onClick = getAttribute(node, "onClick")
        if (!onClick || onClick.value?.type !== "JSXExpressionContainer") return
        const expression = onClick.value.expression
        if (
          expression.type === "ArrowFunctionExpression" ||
          expression.type === "FunctionExpression"
        ) {
          const body = expression.body
          let call = null
          if (body.type === "CallExpression") call = body
          if (body.type === "BlockStatement" && body.body.length === 1) {
            const first = body.body[0]
            if (first.type === "ExpressionStatement" && first.expression.type === "CallExpression") {
              call = first.expression
            }
          }
          if (!call) return
          const callee = context.sourceCode.getText(call.callee)
          if (
            /(router\.(push|replace)|location\.(assign|href)|window\.location|navigate\()/.test(
              callee
            ) ||
            /(router\.(push|replace)|location\.(assign|href)|window\.location|navigate\()/.test(
              context.sourceCode.getText(call)
            )
          ) {
            context.report({ node: onClick, messageId: "useLink" })
          }
        }
      },
    }
  },
}

const noLoadingAndDisabled = {
  meta: {
    type: "problem",
    docs: {
      description: "Do not pass loading and disabled on a Minthe Button at the same time.",
    },
    schema: [],
    messages: {
      both:
        "Do not combine loading and disabled on Button; loading already blocks presses and keeps focus.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (getTagName(node) !== "Button") return
        const loading = getAttribute(node, "loading")
        const disabled = getAttribute(node, "disabled")
        if (!loading || !disabled) return
        const loadingValue = getStringValue(loading)
        if (loadingValue !== null && loadingValue !== "true" && loadingValue !== "") return
        const disabledValue = getStringValue(disabled)
        if (disabledValue === "false") return
        context.report({ node, messageId: "both" })
      },
    }
  },
}

const listItemComponents = new Set([
  "MenuItem",
  "SelectItem",
  "ComboboxItem",
  "ContextMenuItem",
  "AlertDialogAction",
  "AlertDialogCancel",
])

const noListChildSpacing = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Do not add margin classes to children inside Minthe list items or triggers.",
    },
    schema: [],
    messages: {
      spacing:
        "Avoid margin on children inside {{parent}}; it breaks row alignment. Use gap or padding on the item instead.",
    },
  },
  create(context) {
    return {
      JSXElement(node) {
        const parent = getTagName(node.openingElement)
        if (!parent || !listItemComponents.has(parent)) return
        for (const child of node.children) {
          if (child.type !== "JSXElement") continue
          const className = getClassNameValue(child.openingElement)
          if (!className) continue
          const hasMargin = className
            .split(/\s+/)
            .some((token) => /(^|:)m[trblxyse]?-/.test(token))
          if (hasMargin) {
            context.report({
              node: child,
              messageId: "spacing",
              data: { parent },
            })
          }
        }
      },
    }
  },
}

export const rules = {
  "no-restyle": noRestyle,
  "icon-button-needs-label": iconButtonNeedsLabel,
  "no-onclick-navigation": noOnClickNavigation,
  "no-loading-and-disabled": noLoadingAndDisabled,
  "no-list-child-spacing": noListChildSpacing,
}

const plugin = {
  meta: { name: "@minthe-ui/eslint-plugin" },
  rules,
}

export default plugin
