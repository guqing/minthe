"use client"

import { Fragment } from "react"
import { FileText, Globe, Plus, Search } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  CommandBackdrop,
  CommandCollection,
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandPopup,
  CommandPortal,
  CommandRoot,
  CommandSeparator,
  CommandTitle,
  CommandTrigger,
  CommandViewport,
} from "@minthe/ui/command"

type Entry = {
  icon: React.ComponentType
  label: string
  value: string
}

type EntryGroup = {
  items: Entry[]
  value: string
}

const GROUPS: EntryGroup[] = [
  {
    items: [
      { icon: FileText, label: "Quickstart", value: "quickstart" },
      { icon: FileText, label: "Custom domains", value: "domains" },
      { icon: FileText, label: "API reference", value: "api" },
    ],
    value: "Pages",
  },
  {
    items: [
      { icon: Plus, label: "New page", value: "new-page" },
      { icon: Globe, label: "Open live site", value: "live" },
    ],
    value: "Actions",
  },
]

export function CommandGroupedDemo() {
  return (
    <CommandDialog>
      <CommandTrigger
        render={
          <Button size="base" variant="secondary">
            <Search aria-hidden="true" />
            Search
          </Button>
        }
      />
      <CommandPortal>
        <CommandBackdrop />
        <CommandViewport>
          <CommandPopup>
            <CommandTitle>Search</CommandTitle>
            <CommandRoot items={GROUPS}>
              <CommandInput aria-label="Search" placeholder="Search…" />
              <CommandContent>
                <CommandEmpty />
                <CommandList>
                  {(group: EntryGroup, index: number) => (
                    <Fragment key={group.value}>
                      {index > 0 && <CommandSeparator />}
                      <CommandGroup items={group.items}>
                        <CommandGroupLabel>{group.value}</CommandGroupLabel>
                        <CommandCollection>
                          {(item: Entry) => (
                            <CommandItem key={item.value} value={item}>
                              <item.icon />
                              <CommandItemText>{item.label}</CommandItemText>
                            </CommandItem>
                          )}
                        </CommandCollection>
                      </CommandGroup>
                    </Fragment>
                  )}
                </CommandList>
              </CommandContent>
              <CommandFooter />
            </CommandRoot>
          </CommandPopup>
        </CommandViewport>
      </CommandPortal>
    </CommandDialog>
  )
}
