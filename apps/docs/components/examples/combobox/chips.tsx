"use client";

import { Combobox } from "@minthe-ui/ui/combobox";

type Language = { label: string; value: string };

const LANGUAGES: Language[] = [
  { label: "TypeScript", value: "typescript" },
  { label: "JavaScript", value: "javascript" },
  { label: "Go", value: "go" },
  { label: "Rust", value: "rust" },
  { label: "Python", value: "python" },
  { label: "Ruby", value: "ruby" },
];

const ChipsExample = () => (
  <Combobox.Field className="w-full max-w-80" name="languages">
    <Combobox.Header>
      <Combobox.Label>Languages</Combobox.Label>
    </Combobox.Header>
    <Combobox.Root
      defaultValue={[LANGUAGES[0], LANGUAGES[2]]}
      items={LANGUAGES}
      multiple
    >
      <Combobox.InputGroup size="base">
        <Combobox.Chips>
          <Combobox.Value>
            {(value: Language[]) => (
              <>
                {value.map((language) => (
                  <Combobox.Chip
                    aria-label={language.label}
                    key={language.value}
                  >
                    <Combobox.ChipLabel>
                      <span>{language.label}</span>
                    </Combobox.ChipLabel>
                    <Combobox.ChipRemove
                      aria-label={`Remove ${language.label}`}
                    />
                  </Combobox.Chip>
                ))}
                <Combobox.Input
                  placeholder={value.length > 0 ? "" : "Add a language"}
                />
              </>
            )}
          </Combobox.Value>
        </Combobox.Chips>
        <Combobox.Clear />
        <Combobox.Trigger />
      </Combobox.InputGroup>
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup>
            <Combobox.Empty>No language found.</Combobox.Empty>
            <Combobox.List>
              {(language: Language) => (
                <Combobox.Item key={language.value} value={language}>
                  <Combobox.ItemIndicator />
                  <Combobox.ItemText>{language.label}</Combobox.ItemText>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  </Combobox.Field>
);

export default ChipsExample;
