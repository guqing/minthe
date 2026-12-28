import { spawnSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { afterEach, describe, expect, it } from "vitest"
import plugin, { preset } from "./oxlint.mjs"

const packageDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const oxlintBin = path.join(packageDir, "node_modules/.bin/oxlint")

const SAMPLE = `import { Button, MenuItem } from "@minthe-ui/ui"

export const Demo = () => (
  <div>
    <Button className="p-2 text-alert-destructive" loading disabled>Save</Button>
    <Button><svg /></Button>
    <Button onClick={() => router.push("/next")}>Next</Button>
    <MenuItem><span className="ms-2">Label</span></MenuItem>
  </div>
)
`

const temps = []
afterEach(() => {
  while (temps.length > 0) {
    fs.rmSync(temps.pop(), { recursive: true, force: true })
  }
})

function makeConsumer() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "minthe-oxlint-"))
  temps.push(dir)
  const scope = path.join(dir, "node_modules", "@minthe-ui")
  fs.mkdirSync(scope, { recursive: true })
  fs.symlinkSync(packageDir, path.join(scope, "eslint-plugin"), "dir")
  fs.symlinkSync(
    path.join(packageDir, "node_modules", "oxlint"),
    path.join(dir, "node_modules", "oxlint"),
    "dir"
  )
  fs.writeFileSync(path.join(dir, "sample.tsx"), SAMPLE)
  return dir
}

function runOxlint(dir, config) {
  const result = spawnSync(oxlintBin, ["-c", config, "sample.tsx"], {
    cwd: dir,
    encoding: "utf8",
  })
  return `${result.stdout ?? ""}\n${result.stderr ?? ""}`
}

describe("Oxlint preset", () => {
  it("exposes the Minthe plugin and enables every rule", () => {
    expect(plugin.meta.name).toBe("minthe")
    expect(Object.keys(plugin.rules).sort()).toEqual([
      "icon-button-needs-label",
      "no-list-child-spacing",
      "no-loading-and-disabled",
      "no-onclick-navigation",
      "no-restyle",
    ])
    expect(preset.jsPlugins).toEqual([
      { name: "minthe", specifier: "@minthe-ui/eslint-plugin/oxlint" },
    ])
    expect(Object.keys(preset.rules).sort()).toEqual(
      Object.keys(plugin.rules)
        .map((rule) => `minthe/${rule}`)
        .sort()
    )
    expect(Object.values(preset.rules).every((level) => level === "error")).toBe(
      true
    )
  })

  it("runs through an .oxlintrc.json extends entry", () => {
    const dir = makeConsumer()
    fs.writeFileSync(
      path.join(dir, ".oxlintrc.json"),
      JSON.stringify({
        extends: ["./node_modules/@minthe-ui/eslint-plugin/oxlint.preset.json"],
      })
    )
    const output = runOxlint(dir, ".oxlintrc.json")
    expect(output).toContain("minthe(no-restyle)")
    expect(output).toContain("text-alert-destructive")
    expect(output).toContain("minthe(no-loading-and-disabled)")
    expect(output).toContain("minthe(icon-button-needs-label)")
    expect(output).toContain("minthe(no-onclick-navigation)")
    expect(output).toContain("minthe(no-list-child-spacing)")
  })

  it.skipIf(!process.features.typescript)(
    "runs through an oxlint.config.ts extends preset",
    () => {
      const dir = makeConsumer()
      fs.writeFileSync(
        path.join(dir, "oxlint.config.ts"),
        `import { preset } from "@minthe-ui/eslint-plugin/oxlint"
import { defineConfig } from "oxlint"

export default defineConfig({ extends: [preset] })
`
      )
      const output = runOxlint(dir, "oxlint.config.ts")
      expect(output).toContain("minthe(no-restyle)")
      expect(output).toContain("minthe(no-loading-and-disabled)")
      expect(output).toContain("minthe(icon-button-needs-label)")
    }
  )
})
