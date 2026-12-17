"use client"

import * as React from "react"
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@minthe/ui/combobox"

const fruits = ["Apple", "Banana", "Cherry", "Mango"]

export function ComboboxControlledDemo() {
  const [value, setValue] = React.useState<string | null>("Banana")

  return (
    <div className="flex flex-col items-start gap-2">
      <Combobox
        items={fruits}
        value={value}
        onValueChange={(next) => setValue(next)}
      >
        <ComboboxInputGroup className="w-64">
          <ComboboxInput aria-label="Fruit" placeholder="Search fruit" />
          <ComboboxClear />
          <ComboboxTrigger />
        </ComboboxInputGroup>
        <ComboboxContent>
          <ComboboxEmpty>No fruit found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <p className="text-meta-sm text-muted-foreground">
        Selected: {value ?? "none"}
      </p>
    </div>
  )
}
