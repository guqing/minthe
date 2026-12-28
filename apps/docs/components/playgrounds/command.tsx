"use client"

import { useState } from "react"
import { Button } from "@minthe-ui/ui/button"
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
} from "@minthe-ui/ui/command"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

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

const Search = () => (
  <Icon>
    <circle cx="7.25" cy="7.25" r="4.5" />
    <path d="m10.75 10.75 2.75 2.75" />
  </Icon>
)

type Page = { label: string; value: string }

const PAGES: Page[] = [
  { label: "Quickstart", value: "quickstart" },
  { label: "Custom domains", value: "domains" },
  { label: "API reference", value: "api" },
  { label: "Changelog", value: "changelog" },
]

const code = [
  'import { Button } from "@minthe-ui/ui/button";',
  'import { CommandBackdrop, CommandContent, CommandDialog, CommandEmpty, CommandFooter, CommandInput, CommandItem, CommandItemText, CommandList, CommandLoading, CommandPopup, CommandPortal, CommandRoot, CommandTitle, CommandTrigger, CommandViewport } from "@minthe-ui/ui/command";',
  "",
  "type IconProps = { children: React.ReactNode; className?: string };",
  "",
  "const Icon = ({ children, className }: IconProps) => (",
  "  <svg",
  '    aria-hidden="true"',
  "    className={className}",
  '    fill="none"',
  '    height="16"',
  '    stroke="currentColor"',
  '    strokeLinecap="round"',
  '    strokeLinejoin="round"',
  '    strokeWidth="1.5"',
  '    viewBox="0 0 16 16"',
  '    width="16"',
  "  >",
  "    {children}",
  "  </svg>",
  ");",
  "",
  "const File = () => (",
  "  <Icon>",
  '    <path d="M3.17 13.5V2.5C3.17 2.13 3.47 1.83 3.83 1.83H12.17C12.53 1.83 12.83 2.13 12.83 2.5V10.4V10.64C12.83 11.15 12.67 11.65 12.36 12.05C11.36 13.38 9.79 14.17 8.12 14.17H4H3.83C3.47 14.17 3.17 13.87 3.17 13.5Z" />',
  '    <path d="M12.83 10.4C12.83 12.11 10.43 12.11 9.4 11.43L8.66 12.16C7.37 13.44 5.82 14.17 4 14.17" />',
  "  </Icon>",
  ");",
  "",
  "const Search = () => (",
  "  <Icon>",
  '    <circle cx="7.25" cy="7.25" r="4.5" />',
  '    <path d="m10.75 10.75 2.75 2.75" />',
  "  </Icon>",
  ");",
  "",
  "type Page = { label: string; value: string };",
  "",
  "const PAGES: Page[] = [",
  '  { label: "Quickstart", value: "quickstart" },',
  '  { label: "Custom domains", value: "domains" },',
  '  { label: "API reference", value: "api" },',
  '  { label: "Changelog", value: "changelog" },',
  "];",
  "",
  "<CommandDialog>",
  "  <CommandTrigger",
  "    render={",
  '      <Button iconLeft={<Search />} size="base" variant="secondary">',
  "        Search",
  "      </Button>",
  "    }",
  "  />",
  "  <CommandPortal>",
  "    <CommandBackdrop />",
  "    <CommandViewport>",
  "      <CommandPopup>",
  "        <CommandTitle>Search</CommandTitle>",
  "        <CommandRoot items={PAGES}>",
  '          <CommandInput aria-label="Search" placeholder="Search…" />',
  "          <CommandContent>",
  "            <CommandEmpty />",
  "            <CommandList>",
  "              {(item: Page) => (",
  "                <CommandItem key={item.value} value={item}>",
  "                  <File />",
  "                  <CommandItemText>{item.label}</CommandItemText>",
  "                </CommandItem>",
  "              )}",
  "            </CommandList>",
  "            <CommandLoading />",
  "          </CommandContent>",
  "          <CommandFooter />",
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
      ariaLabel="Command playground preview"
      code={code}
      preview={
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
                <CommandRoot items={PAGES}>
                  <CommandInput aria-label="Search" placeholder="Search…" />
                  <CommandContent loading={loading}>
                    <CommandEmpty />
                    <CommandList>
                      {(item: Page) => (
                        <CommandItem key={item.value} value={item}>
                          <File />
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
