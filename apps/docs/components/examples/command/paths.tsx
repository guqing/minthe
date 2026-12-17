"use client"

import { Globe, Lock, Users } from "lucide-react"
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
