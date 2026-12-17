"use client"

import { Button } from "@minthe/ui/button"
import {
  CommandBackdrop,
  CommandContent,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandItemPath,
  CommandItemText,
  CommandList,
  CommandPopup,
  CommandPortal,
  CommandRoot,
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

const Globe = () => (
  <Icon>
    <path d="M14.33 8C14.33 11.5 11.5 14.33 8 14.33C4.5 14.33 1.67 11.5 1.67 8C1.67 4.5 4.5 1.67 8 1.67C11.5 1.67 14.33 4.5 14.33 8Z" />
    <path d="M8 14.33C6.53 14.33 5.33 11.5 5.33 8C5.33 4.5 6.53 1.67 8 1.67C9.47 1.67 10.67 4.5 10.67 8C10.67 11.5 9.47 14.33 8 14.33Z" />
    <path d="M14 8H2" />
  </Icon>
)

const Lock = () => (
  <Icon>
    <path d="M3.17 7.17C3.17 6.8 3.47 6.5 3.83 6.5H12.17C12.53 6.5 12.83 6.8 12.83 7.17V13.5C12.83 13.87 12.53 14.17 12.17 14.17H3.83C3.47 14.17 3.17 13.87 3.17 13.5V7.17Z" />
    <path d="M10.83 6.5V4.83C10.83 3.27 9.56 2 8 2C6.44 2 5.17 3.27 5.17 4.83V6.5" />
    <path d="M8 9.33V11.33" />
  </Icon>
)

const Users = () => (
  <Icon>
    <circle cx="6" cy="5.5" r="2.25" />
    <path d="M1.75 13a4.25 4.25 0 0 1 8.5 0" />
    <path d="M10.75 3.5a2.25 2.25 0 0 1 0 4.5" />
    <path d="M14.25 13a4.25 4.25 0 0 0-2.5-3.9" />
  </Icon>
)

type Setting = {
  icon: React.ComponentType
  label: string
  path: string[]
  value: string
}

const SETTINGS: Setting[] = [
  {
    icon: Globe,
    label: "Custom domain",
    path: ["Settings", "Domain setup"],
    value: "domain",
  },
  {
    icon: Lock,
    label: "Authentication",
    path: ["Settings", "Security"],
    value: "auth",
  },
  {
    icon: Users,
    label: "Members",
    path: ["Settings", "Workspace", "Members"],
    value: "members",
  },
]

export function CommandPathsDemo() {
  return (
    <CommandDialog>
      <CommandTrigger
        render={
          <Button size="base" variant="secondary">
            Find setting
          </Button>
        }
      />
      <CommandPortal>
        <CommandBackdrop />
        <CommandViewport>
          <CommandPopup>
            <CommandTitle>Settings</CommandTitle>
            <CommandRoot items={SETTINGS}>
              <CommandInput
                aria-label="Search settings"
                placeholder="Search settings…"
              />
              <CommandContent>
                <CommandEmpty />
                <CommandList>
                  {(item: Setting) => (
                    <CommandItem key={item.value} value={item}>
                      <item.icon />
                      <CommandItemText>{item.label}</CommandItemText>
                      <CommandItemPath segments={item.path} />
                    </CommandItem>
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
