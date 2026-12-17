import { expect, test } from "@playwright/test"
import { gotoTheme, routes } from "./helpers"

const themes = ["light", "dark"] as const

for (const theme of themes) {
  test.describe(`${theme} visual baselines`, () => {
    for (const route of routes) {
      test(`${route.name} ${theme} 1440x900`, async ({ page }) => {
        await gotoTheme(page, route.path, theme)
        await expect(page).toHaveScreenshot(`${route.name}-${theme}.png`, {
          animations: "disabled",
          caret: "hide",
        })
      })
    }
  })
}
