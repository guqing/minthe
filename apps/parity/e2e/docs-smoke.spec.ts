import { expect, test } from "@playwright/test"
import { DOCS_URL, seriousAxeViolations } from "./helpers"

const docsPages = ["button", "select"] as const

test("Table playground keeps row selection across control changes", async ({ page }) => {
  await page.goto(`${DOCS_URL}/docs/components/table`, { waitUntil: "networkidle" })
  const preview = page.getByRole("region", { name: "Preview", exact: true })
  const mode = preview.getByRole("radiogroup", { name: "rowSelectionMode" })
  const all = preview.getByRole("checkbox", { name: "Select all rows" })
  const rows = preview.getByRole("checkbox", { name: "Select row", exact: true })
  await expect(rows).toHaveCount(3)
  await expect(rows.first()).toBeChecked()
  await expect(all).toBeChecked({ indeterminate: true })
  await expect(all.locator("svg:visible")).toHaveCount(1)
  await expect(rows.first().locator("svg:visible")).toHaveCount(1)

  await rows.nth(1).click()
  await preview.getByRole("radio", { name: "single" }).click()
  await mode.getByRole("radio", { name: "none" }).click()
  await expect(rows).toHaveCount(0)
  await mode.getByRole("radio", { name: "multiple" }).click()
  await expect(rows.nth(1)).toBeChecked()
  const loading = preview.getByRole("switch", { name: "loading" })
  await loading.click()
  await expect(all).toBeDisabled()
  await loading.click()
  await expect(rows.nth(1)).toBeChecked()
  await all.click()
  await expect(all).toBeChecked()
  await all.click()
  await expect(rows.first()).not.toBeChecked()
})

test("Table copy button shows the success icon only after copying", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => { document.body.dataset.copied = text } },
    })
  })
  await page.goto(`${DOCS_URL}/docs/components/table`, { waitUntil: "networkidle" })
  const button = page.getByRole("button", { name: /^Copy mint_live_/ }).first()
  const icon = button.locator("svg")
  const value = await button.locator("..").locator("span").first().innerText()
  await expect(icon).toHaveCSS("color", "rgb(141, 141, 141)")
  await button.click()
  await expect(page.locator("body")).toHaveAttribute("data-copied", value)
  await expect(icon).toHaveCSS("color", "rgb(43, 154, 102)")
  await expect(icon).toHaveCSS("color", "rgb(141, 141, 141)")
})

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
