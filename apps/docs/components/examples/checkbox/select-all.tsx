"use client"

import { useState } from "react"
import {
  Checkbox,
  CheckboxContent,
  CheckboxField,
  CheckboxHeader,
  CheckboxIndicator,
  CheckboxLabel,
} from "@minthe/ui/checkbox"

const PAGES = ["Introduction", "Quickstart", "API reference"]

export function CheckboxSelectAllDemo() {
  const [checked, setChecked] = useState([true, false, false])
  const all = checked.every(Boolean)
  const some = checked.some(Boolean)

  return (
    <div className="flex w-fit max-w-80 flex-col gap-3">
      <CheckboxField>
        <Checkbox
          checked={all}
          indeterminate={some && !all}
          onCheckedChange={(next) => {
            setChecked(checked.map(() => next))
          }}
        >
          <CheckboxIndicator />
        </Checkbox>
        <CheckboxContent>
          <CheckboxHeader>
            <CheckboxLabel>All pages</CheckboxLabel>
          </CheckboxHeader>
        </CheckboxContent>
      </CheckboxField>
      <div className="flex flex-col gap-3 ps-6">
        {PAGES.map((page, index) => (
          <CheckboxField key={page}>
            <Checkbox
              checked={checked[index]}
              onCheckedChange={(next) => {
                setChecked(
                  checked.map((value, i) => (i === index ? next : value))
                )
              }}
            >
              <CheckboxIndicator />
            </Checkbox>
            <CheckboxContent>
              <CheckboxHeader>
                <CheckboxLabel>{page}</CheckboxLabel>
              </CheckboxHeader>
            </CheckboxContent>
          </CheckboxField>
        ))}
      </div>
    </div>
  )
}
