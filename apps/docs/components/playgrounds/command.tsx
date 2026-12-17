"use client"

import { Search } from "lucide-react"
import { useState } from "react"
import { Button } from "@minthe/ui/button"
import {
  CommandBackdrop,
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandLoading,
  CommandPopup,
  CommandPortal,
  CommandRoot,
  CommandTitle,
  CommandTrigger,
  CommandViewport,
} from "@minthe/ui/command"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

type Page = { label: string; value: string }

const PAGES: Page[] = [
  { label: "Quickstart", value: "quickstart" },
  { label: "Custom domains", value: "domains" },
  { label: "API reference", value: "api" },
  { label: "Changelog", value: "changelog" },
]

const code = [
    'import { Button } from "@minthe/ui/button"',
    'import { CommandBackdrop, CommandDialog, CommandRoot } from "@minthe/ui/command"',
    "",
    "const PAGES = [",
    '  { label: "Quickstart", value: "quickstart" },',
    '  { label: "Custom domains", value: "domains" },',
    '  { label: "API reference", value: "api" },',
    '  { label: "Changelog", value: "changelog" },',
    "]",
    "",
    "<CommandDialog>",
    '  <CommandTrigger render={<Button size="base" variant="secondary"><Search />Search</Button>} />',
    "  <CommandPortal>",
    "    <CommandBackdrop />",
    "    <CommandViewport>",
    "      <CommandPopup>",
    "        <CommandTitle>Search</CommandTitle>",
    "        <CommandRoot items={PAGES}>",
    '          <CommandInput aria-label="Search" placeholder="Search…" />',
    "          <CommandContent loading={loading}>",
    "            <CommandEmpty />",
    "            <CommandList>",
    "              {(item: Page) => (",
    "                <CommandItem key={item.value} value={item}>",
    "                  <Search />",
    "                  <CommandItemText>{item.label}</CommandItemText>",
    "                </CommandItem>",
    "              )}",
    "            </CommandList>",
    "            <CommandLoading />",
    "          </CommandContent>",
    "          {footer ? <CommandFooter /> : null}",
    "        </CommandRoot>",
    "      </CommandPopup>",
    "    </CommandViewport>",
    "  </CommandPortal>",
    "</CommandDialog>",
  ].join("\n")

export function CommandPlayground() {
  const [footer, setFooter] = useState(true)
  const [loading, setLoading] = useState(false)
  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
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
                <CommandRoot items={PAGES}>
                  <CommandInput aria-label="Search" placeholder="Search…" />
                  <CommandContent loading={loading}>
                    <CommandEmpty />
                    <CommandList>
                      {(item: Page) => (
                        <CommandItem key={item.value} value={item}>
                          <Search aria-hidden="true" />
                          <CommandItemText>{item.label}</CommandItemText>
                        </CommandItem>
                      )}
                    </CommandList>
                    <CommandLoading />
                  </CommandContent>
                  {footer ? <CommandFooter /> : null}
                </CommandRoot>
              </CommandPopup>
            </CommandViewport>
          </CommandPortal>
        </CommandDialog>
      }
      controls={[
        {
          type: "switch",
          label: "footer",
          checked: footer,
          onChange: setFooter,
        },
        {
          type: "switch",
          label: "loading",
          checked: loading,
          onChange: setLoading,
        },
      ]}
    />
  )
}
