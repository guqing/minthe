import { Linter } from "eslint"
import { describe, expect, it } from "vitest"
import plugin from "./index.mjs"

const linter = new Linter()

function lint(code, rule, options = {}) {
  return linter.verify(code, [
    {
      files: ["**/*.jsx"],
      languageOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        parserOptions: { ecmaFeatures: { jsx: true } },
      },
      plugins: { minthe: plugin },
      rules: {
        [`minthe/${rule}`]:
          rule === "no-restyle" && options !== false ? ["error", options] : "error",
      },
    },
  ], "test.jsx")
}

describe("minthe eslint plugin", () => {
  it("allows layout classes on components", () => {
    const messages = lint('const x = <Button variant="primary" size="base" className="w-full mt-2" />', "no-restyle")
    expect(messages).toHaveLength(0)
  })

  it("rejects visual restyle classes", () => {
    const messages = lint('const x = <Button variant="primary" size="base" className="bg-red-500 rounded-full" />', "no-restyle")
    expect(messages).toHaveLength(1)
    expect(messages[0].message).toContain("bg-red-500")
    expect(messages[0].message).toContain("rounded-full")
  })

  it("requires a label on icon-only buttons", () => {
    const messages = lint('const x = <Button variant="ghost" size="small" shape="square"><Plus /></Button>', "icon-button-needs-label")
    expect(messages).toHaveLength(1)
  })

  it("accepts text or aria-label buttons", () => {
    expect(lint('const x = <Button variant="primary" size="base">Save</Button>', "icon-button-needs-label")).toHaveLength(0)
    expect(lint('const x = <Button variant="ghost" size="small" shape="square" aria-label="More"><Plus /></Button>', "icon-button-needs-label")).toHaveLength(0)
  })

  it("flags onClick navigation", () => {
    const messages = lint('const x = <Button variant="primary" size="base" onClick={() => router.push("/docs")}>Docs</Button>', "no-onclick-navigation")
    expect(messages).toHaveLength(1)
  })

  it("flags loading plus disabled", () => {
    const messages = lint('const x = <Button variant="primary" size="base" loading disabled />', "no-loading-and-disabled")
    expect(messages).toHaveLength(1)
  })

  it("flags margin on list item children", () => {
    const messages = lint('const x = <MenuItem><span className="ml-2">Title</span></MenuItem>', "no-list-child-spacing")
    expect(messages).toHaveLength(1)
  })
})
