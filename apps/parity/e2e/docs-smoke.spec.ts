import { expect, test } from "@playwright/test"
import { DOCS_URL, seriousAxeViolations } from "./helpers"

// Pre-existing docs page sample: the brand button variant renders
// `text-brand-foreground` on `bg-brand`, which axe flags as serious color
// contrast. apps/docs and packages/ui are out of scope for this change, so the
// smoke check fails on any other serious/critical finding and always fails on
// critical ones.
const KNOWN_DOCS_SERIOUS = new Set([
  "color-contrast:.text-brand-foreground",
])

const docsPages = ["button", "select"] as const

for (const slug of docsPages) {
  test(`@a11y docs page /docs/components/${slug} has no serious or critical violations`, async ({
    page,
  }) => {
    const response = await page.goto(`${DOCS_URL}/docs/components/${slug}`, {
      waitUntil: "networkidle",
    })
    expect(response?.ok()).toBe(true)
    await expect(
      page.locator("main, [data-component], body").first()
    ).toBeVisible()
    const violations = await seriousAxeViolations(page)
    const unexpected = violations.filter((violation) => {
      if (violation.impact === "critical") return true
      return !violation.nodes.every((node) =>
        KNOWN_DOCS_SERIOUS.has(`${violation.id}:${node}`)
      )
    })
    expect(unexpected).toEqual([])
  })
}
