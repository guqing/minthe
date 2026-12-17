"use client"

import {
  Checkbox,
  CheckboxContent,
  CheckboxDescription,
  CheckboxField,
  CheckboxHeader,
  CheckboxHint,
  CheckboxIndicator,
  CheckboxLabel,
} from "@minthe/ui/checkbox"

export function CheckboxLabeledDemo() {
  return (
    <div className="flex w-fit max-w-80 flex-col gap-3">
      <CheckboxField name="updates">
        <Checkbox defaultChecked>
          <CheckboxIndicator />
        </Checkbox>
        <CheckboxContent>
          <CheckboxHeader>
            <CheckboxLabel>Product updates</CheckboxLabel>
            <CheckboxHint>(Optional)</CheckboxHint>
          </CheckboxHeader>
          <CheckboxDescription>
            A monthly email about new features.
          </CheckboxDescription>
        </CheckboxContent>
      </CheckboxField>
      <CheckboxField disabled name="billing">
        <Checkbox defaultChecked>
          <CheckboxIndicator />
        </Checkbox>
        <CheckboxContent>
          <CheckboxHeader>
            <CheckboxLabel>Billing receipts</CheckboxLabel>
          </CheckboxHeader>
          <CheckboxDescription>
            Only owners can change this.
          </CheckboxDescription>
        </CheckboxContent>
      </CheckboxField>
    </div>
  )
}
