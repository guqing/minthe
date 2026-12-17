"use client"

import * as React from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@minthe/ui/combobox"

const fruits = ["Apple", "Banana", "Cherry", "Mango"]

export function ComboboxDisabledItemDemo() {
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
          <ComboboxInput aria-label="Fruit" placeholder="Search fruit" />
          <ComboboxTrigger />
        </ComboboxInputGroup>
        <ComboboxContent>
          <ComboboxEmpty>No fruit found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem
                key={item}
                value={item}
                disabled={item === "Cherry"}
              >
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <p className="text-meta-sm text-muted-foreground">
        Selected: {selected ?? "none"} (Cherry is disabled)
      </p>
    </div>
  )
}
