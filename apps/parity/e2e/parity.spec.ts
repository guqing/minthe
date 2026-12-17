import { expect, test } from "@playwright/test"
import { gotoTheme, routes, seriousAxeViolations, shellMetrics } from "./helpers"

const themes = ["light", "dark"] as const

const expected = {
  light: {
    bodyBackground: "rgb(249, 249, 249)",
    sidebarBackground: "rgb(240, 240, 240)",
    publishBackground: "rgb(17, 17, 17)",
    publishColor: "rgb(252, 252, 252)",
  },
  dark: {
    bodyBackground: "rgb(25, 25, 25)",
    sidebarBackground: "rgb(0, 0, 0)",
    publishBackground: "rgb(252, 252, 252)",
    publishColor: "rgb(32, 32, 32)",
  },
} as const

for (const theme of themes) {
  test.describe(`${theme} shell tokens`, () => {
    for (const route of routes) {
      test(`${route.name} uses reference shell layout and tokens`, async ({
        page,
      }) => {
        await gotoTheme(page, route.path, theme)

        const metrics = await shellMetrics(page)
        expect(metrics.dark).toBe(theme === "dark")
        expect(metrics.bodyBackground).toBe(expected[theme].bodyBackground)
        expect(metrics.sidebarBackground).toBe(
          expected[theme].sidebarBackground
        )
        expect(metrics.railWidth).toBe(56)
        expect(metrics.sidebarWidth).toBe(280)

        await expect(page.locator("main")).toBeVisible()
        await expect(
          page.getByRole("heading", { name: route.heading, level: 1 })
        ).toBeVisible()
      })
    }
  })
}

test.describe("editor chrome", () => {
  for (const theme of themes) {
    test(`tree rows and publish button match reference metrics (${theme})`, async ({
      page,
    }) => {
      await gotoTheme(page, "/editor", theme)

      const row = page.locator("[data-tree-row]").first()
      await expect(row).toBeVisible()
      const rowStyle = await row.evaluate((element) => {
        const style = getComputedStyle(element)
        return {
          height: element.getBoundingClientRect().height,
          radius: style.borderRadius,
        }
      })
      expect(rowStyle.height).toBe(32)
      expect(rowStyle.radius).toBe("4px")

      const publish = page.getByRole("button", { name: "Publish", exact: true })
      await expect(publish).toBeVisible()
      const publishStyle = await publish.evaluate((element) => {
        const style = getComputedStyle(element)
        return {
          height: element.getBoundingClientRect().height,
          radius: style.borderRadius,
          background: style.backgroundColor,
          color: style.color,
        }
      })
      expect(publishStyle.height).toBe(32)
      expect(publishStyle.radius).toBe("6px")
      expect(publishStyle.background).toBe(expected[theme].publishBackground)
      expect(publishStyle.color).toBe(expected[theme].publishColor)
    })
  }

  test("publish button focus ring uses brand ring and halo tokens", async ({
    page,
  }) => {
    await gotoTheme(page, "/editor", "light")

    let focused = false
    for (let index = 0; index < 60; index += 1) {
      await page.keyboard.press("Tab")
      const label = await page.evaluate(
        () => document.activeElement?.getAttribute("aria-label") ?? ""
      )
      if (label === "Publish") {
        focused = true
        break
      }
    }
    expect(focused).toBe(true)
    await expect(
      page.getByRole("button", { name: "Publish", exact: true })
    ).toBeFocused()

    await page.waitForTimeout(350)
    const shadow = await page
      .getByRole("button", { name: "Publish", exact: true })
      .evaluate((element) => getComputedStyle(element).boxShadow)
    expect(shadow).toContain("rgb(76, 187, 165) 0px 0px 0px 1px")
    expect(shadow).toContain("rgb(200, 244, 233) 0px 0px 0px 2px")
  })

  test("dark publish button focus ring keeps the brand ring", async ({
    page,
  }) => {
    await gotoTheme(page, "/editor", "dark")

    let focused = false
    for (let index = 0; index < 60; index += 1) {
      await page.keyboard.press("Tab")
      const label = await page.evaluate(
        () => document.activeElement?.getAttribute("aria-label") ?? ""
      )
      if (label === "Publish") {
        focused = true
        break
      }
    }
    expect(focused).toBe(true)

    await page.waitForTimeout(350)
    const shadow = await page
      .getByRole("button", { name: "Publish", exact: true })
      .evaluate((element) => getComputedStyle(element).boxShadow)
    expect(shadow).toContain("rgb(76, 187, 165) 0px 0px 0px 1px")
    expect(shadow).toContain("rgb(31, 74, 66) 0px 0px 0px 2px")
  })

  test("theme toggle updates html.dark", async ({ page }) => {
    await gotoTheme(page, "/editor", "light")
    await page.getByRole("button", { name: "Profile menu" }).click()
    await page.getByRole("menuitemradio", { name: "Dark" }).click()
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.classList.contains("dark"))
      )
      .toBe(true)
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(25, 25, 25)"
    )
  })
})

test.describe("accessibility @a11y", () => {
  for (const route of routes) {
    test(`@a11y ${route.name} has no serious or critical violations`, async ({
      page,
    }) => {
      await gotoTheme(page, route.path, "light")
      const violations = await seriousAxeViolations(page)
      expect(violations).toEqual([])
    })
  }

  test("@a11y editor dark theme has no serious or critical violations", async ({
    page,
  }) => {
    await gotoTheme(page, "/editor", "dark")
    const violations = await seriousAxeViolations(page)
    expect(violations).toEqual([])
  })
})
