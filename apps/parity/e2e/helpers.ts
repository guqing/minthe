import { expect, type Page } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

export const PARITY_URL = "http://127.0.0.1:3100"
export const DOCS_URL = "http://127.0.0.1:3101"

type Theme = "light" | "dark"

export const routes = [
  { name: "editor", path: "/editor", heading: "介绍" },
  { name: "publishes", path: "/publishes", heading: "Mintlify Starter Kit" },
  { name: "analytics", path: "/analytics", heading: "Traffic" },
  { name: "autopilot", path: "/autopilot", heading: "Connect your repository" },
  { name: "assistant", path: "/assistant", heading: "Assistant" },
  { name: "mcp", path: "/mcp", heading: "Connect" },
  { name: "mcp-credentials", path: "/mcp/credentials", heading: "Credentials" },
  {
    name: "settings-domain",
    path: "/settings/domain",
    heading: "Set up your custom domain",
  },
  { name: "settings-site", path: "/settings/site", heading: "Site" },
  { name: "settings-access", path: "/settings/access", heading: "Access" },
  { name: "settings-billing", path: "/settings/billing", heading: "Billing" },
  {
    name: "settings-api-keys",
    path: "/settings/api-keys",
    heading: "API keys",
  },
  {
    name: "settings-notifications",
    path: "/settings/notifications",
    heading: "Notifications",
  },
  {
    name: "inbox",
    path: "/inbox",
    heading: "Nothing needs your attention",
  },
  {
    name: "inbox-suggestion",
    path: "/inbox?section=suggestion",
    heading: "No suggestions right now",
  },
  {
    name: "inbox-comment",
    path: "/inbox?section=comment",
    heading: "No comments right now",
  },
  {
    name: "inbox-request",
    path: "/inbox?section=request",
    heading: "No requests or invites right now",
  },
  {
    name: "inbox-verification",
    path: "/inbox?section=verification",
    heading: "No verification updates right now",
  },
] as const

export function routeUrl(path: string, theme: Theme) {
  const separator = path.includes("?") ? "&" : "?"
  return `${path}${separator}theme=${theme}`
}

export async function gotoTheme(page: Page, path: string, theme: Theme) {
  await page.goto(routeUrl(path, theme), { waitUntil: "networkidle" })
  await page.evaluate(() => document.fonts.ready)
}

export async function shellMetrics(page: Page) {
  return page.evaluate(() => {
    const rail = document.querySelector<HTMLElement>('[data-testid="rail"]')
    const sidebar = document.querySelector<HTMLElement>(
      '[data-testid="sidebar"]'
    )
    if (!rail || !sidebar) {
      throw new Error("Parity shell landmarks are missing")
    }
    return {
      dark: document.documentElement.classList.contains("dark"),
      bodyBackground: getComputedStyle(document.body).backgroundColor,
      railWidth: rail.getBoundingClientRect().width,
      sidebarWidth: sidebar.getBoundingClientRect().width,
      sidebarBackground: getComputedStyle(sidebar).backgroundColor,
    }
  })
}

export async function seriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze()
  return results.violations
    .filter(
      (violation) =>
        violation.impact === "serious" || violation.impact === "critical"
    )
    .map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.map((node) => node.target.join(" ")),
    }))
}

export { expect }
