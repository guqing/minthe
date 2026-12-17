"use client"

import {
  Combobox,
  ComboboxChip,
  ComboboxChipLabel,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxClear,
  ComboboxEmpty,
  ComboboxField,
  ComboboxHeader,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxTrigger,
  ComboboxValue,
} from "@minthe/ui/combobox"

type Language = { label: string; value: string }

const LANGUAGES: Language[] = [
  { label: "TypeScript", value: "typescript" },
  { label: "JavaScript", value: "javascript" },
  { label: "Go", value: "go" },
  { label: "Rust", value: "rust" },
  { label: "Python", value: "python" },
  { label: "Ruby", value: "ruby" },
]

export function ComboboxChipsDemo() {
  return (
    <ComboboxField className="w-full max-w-80" name="languages">
      <ComboboxHeader>
        <ComboboxLabel>Languages</ComboboxLabel>
      </ComboboxHeader>
      <Combobox
        defaultValue={[LANGUAGES[0], LANGUAGES[2]]}
        items={LANGUAGES}
        multiple
      >
        <ComboboxInputGroup size="base">
          <ComboboxChips>
            <ComboboxValue>
              {(value: Language[]) => (
                <>
                  {value.map((language) => (
                    <ComboboxChip
                      aria-label={language.label}
                      key={language.value}
                    >
                      <ComboboxChipLabel>
                        <span>{language.label}</span>
                      </ComboboxChipLabel>
                      <ComboboxChipRemove
                        aria-label={`Remove ${language.label}`}
                      />
                    </ComboboxChip>
                  ))}
                  <ComboboxInput
                    placeholder={value.length > 0 ? "" : "Add a language"}
                  />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxClear />
          <ComboboxTrigger />
        </ComboboxInputGroup>
        <ComboboxPortal>
          <ComboboxPositioner>
            <ComboboxPopup>
              <ComboboxEmpty>No language found.</ComboboxEmpty>
              <ComboboxList>
                {(language: Language) => (
                  <ComboboxItem key={language.value} value={language}>
                    <ComboboxItemIndicator />
                    <ComboboxItemText>{language.label}</ComboboxItemText>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </Combobox>
    </ComboboxField>
  )
}
