"use client"

import {
  Checkbox,
  CheckboxContent,
  CheckboxDescription,
  CheckboxField,
  CheckboxHeader,
  CheckboxIndicator,
  CheckboxLabel,
} from "@minthe/ui/checkbox"

export function CheckboxSettingsDemo() {
  return (
    <div className="flex w-full max-w-90 flex-col gap-4">
      <CheckboxField name="comments" side="end" size="base">
        <Checkbox defaultChecked>
          <CheckboxIndicator />
        </Checkbox>
        <CheckboxContent>
          <CheckboxHeader>
            <CheckboxLabel>Comment emails</CheckboxLabel>
          </CheckboxHeader>
          <CheckboxDescription>
            Replies and mentions on your pages.
          </CheckboxDescription>
        </CheckboxContent>
      </CheckboxField>
      <CheckboxField name="index" side="end" size="base">
        <Checkbox>
          <CheckboxIndicator />
        </Checkbox>
        <CheckboxContent>
          <CheckboxHeader>
            <CheckboxLabel>Search indexing</CheckboxLabel>
          </CheckboxHeader>
          <CheckboxDescription>
            Let search engines list this page.
          </CheckboxDescription>
        </CheckboxContent>
      </CheckboxField>
    </div>
  )
}
