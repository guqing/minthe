import { expect, test } from "@playwright/test"
import { DOCS_URL, seriousAxeViolations } from "./helpers"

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
    expect(violations).toEqual([])
  })
}
