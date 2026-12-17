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

const fruits = [
  "Apple",
  "Apricot",
  "Banana",
  "Blueberry",
  "Cherry",
  "Mango",
  "Orange",
  "Pear",
]

export function ComboboxSearchSelectDemo() {
  const [selected, setSelected] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col items-start gap-2">
      <Combobox
        items={fruits}
        onValueChange={(next) =>
          setSelected(typeof next === "string" ? next : null)
        }
      >
        <ComboboxInputGroup className="w-64">
          <ComboboxInput aria-label="Fruit" placeholder="Type to filter fruit" />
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
        Selected: {selected ?? "none"} · type to filter, press Enter to choose.
      </p>
    </div>
  )
}
