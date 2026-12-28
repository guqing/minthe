"use client";

import { Select } from "@minthe-ui/ui/select";

const LANGUAGES = {
  go: "Go",
  javascript: "JavaScript",
  python: "Python",
  rust: "Rust",
  swift: "Swift",
  typescript: "TypeScript",
} as const;

type Language = keyof typeof LANGUAGES;

const LANGUAGE_VALUES: Language[] = [
  "typescript",
  "javascript",
  "go",
  "rust",
  "python",
  "swift",
];

const renderLanguages = (value: Language[]) => {
  if (value.length === 0) {
    return "Select languages";
  }
  if (value.length === 1) {
    return LANGUAGES[value[0]];
  }
  return `${LANGUAGES[value[0]]} (+${value.length - 1} more)`;
};

const MultipleExample = () => (
  <Select.Field className="w-full max-w-60" name="languages">
    <Select.Header>
      <Select.Label>Languages</Select.Label>
    </Select.Header>
    <Select.Root defaultValue={["typescript", "go"]} multiple>
      <Select.Trigger size="base">
        <Select.Value>{renderLanguages}</Select.Value>
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.List>
              {LANGUAGE_VALUES.map((value) => (
                <Select.Item key={value} value={value}>
                  <Select.ItemIndicator />
                  <Select.ItemText>{LANGUAGES[value]}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  </Select.Field>
);

export default MultipleExample;