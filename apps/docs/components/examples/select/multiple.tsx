"use client"

import {
  Select,
  SelectField,
  SelectHeader,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue,
} from "@minthe/ui/select"

const LANGUAGES = {
  go: "Go",
  javascript: "JavaScript",
  python: "Python",
  rust: "Rust",
  swift: "Swift",
  typescript: "TypeScript",
} as const

type Language = keyof typeof LANGUAGES

const LANGUAGE_VALUES: Language[] = [
  "typescript",
  "javascript",
  "go",
  "rust",
  "python",
  "swift",
]

const renderLanguages = (value: Language[]) => {
  if (value.length === 0) {
    return "Select languages"
  }
  if (value.length === 1) {
    return LANGUAGES[value[0]]
  }
  return `${LANGUAGES[value[0]]} (+${value.length - 1} more)`
}

export function SelectMultipleDemo() {
  return (
    <SelectField className="w-full max-w-60" name="languages">
      <SelectHeader>
        <SelectLabel>Languages</SelectLabel>
      </SelectHeader>
      <Select defaultValue={["typescript", "go"]} multiple>
        <SelectTrigger size="base">
          <SelectValue>{renderLanguages}</SelectValue>
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner>
            <SelectPopup>
              <SelectList>
                {LANGUAGE_VALUES.map((value) => (
                  <SelectItem key={value} value={value}>
                    <SelectItemIndicator />
                    <SelectItemText>{LANGUAGES[value]}</SelectItemText>
                  </SelectItem>
                ))}
              </SelectList>
            </SelectPopup>
          </SelectPositioner>
        </SelectPortal>
      </Select>
    </SelectField>
  )
}
