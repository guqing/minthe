"use client"

import { Fragment } from "react"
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

type IconProps = { children: React.ReactNode; className?: string }

const Icon = ({ children, className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
    width="16"
  >
    {children}
  </svg>
)

const File = () => (
  <Icon>
    <path d="M3.17 13.5V2.5C3.17 2.13 3.47 1.83 3.83 1.83H12.17C12.53 1.83 12.83 2.13 12.83 2.5V10.4V10.64C12.83 11.15 12.67 11.65 12.36 12.05C11.36 13.38 9.79 14.17 8.12 14.17H4H3.83C3.47 14.17 3.17 13.87 3.17 13.5Z" />
    <path d="M12.83 10.4C12.83 12.11 10.43 12.11 9.4 11.43L8.66 12.16C7.37 13.44 5.82 14.17 4 14.17" />
  </Icon>
)

const Globe = () => (
  <Icon>
    <path d="M14.33 8C14.33 11.5 11.5 14.33 8 14.33C4.5 14.33 1.67 11.5 1.67 8C1.67 4.5 4.5 1.67 8 1.67C11.5 1.67 14.33 4.5 14.33 8Z" />
    <path d="M8 14.33C6.53 14.33 5.33 11.5 5.33 8C5.33 4.5 6.53 1.67 8 1.67C9.47 1.67 10.67 4.5 10.67 8C10.67 11.5 9.47 14.33 8 14.33Z" />
    <path d="M14 8H2" />
  </Icon>
)

const Plus = () => (
  <Icon>
    <path d="M8 4.5V8M8 8V11.5M8 8H4.5M8 8H11.5" />
  </Icon>
)

const Search = () => (
  <Icon>
    <circle cx="7.25" cy="7.25" r="4.5" />
    <path d="m10.75 10.75 2.75 2.75" />
  </Icon>
)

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
      { icon: File, label: "Quickstart", value: "quickstart" },
      { icon: File, label: "Custom domains", value: "domains" },
      { icon: File, label: "API reference", value: "api" },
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
          <Button iconLeft={<Search />} size="base" variant="secondary">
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
