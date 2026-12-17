"use client"

import * as React from "react"
import {
  FileText,
  Globe,
  Keyboard,
  Mail,
  Moon,
  Search,
  Settings,
  Sparkles,
} from "lucide-react"
import { Command } from "@/components/ui/command"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { cn } from "@/lib/cn"

export type CommandPaletteCommand = {
  id: string
  label: string
  group: string
  icon?: React.ReactNode
  shortcut?: string
  keywords?: string
  onSelect?: () => void
}

export type CommandPaletteProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactElement
  commands?: CommandPaletteCommand[]
  placeholder?: string
  emptyLabel?: string
  title?: string
  description?: string
  enableShortcut?: boolean
  onSelect?: (command: CommandPaletteCommand) => void
  ariaLabel?: string
  className?: string
}

const defaultCommands: CommandPaletteCommand[] = [
  {
    id: "page-getting-started",
    label: "Getting Started",
    group: "Pages",
    icon: <FileText />,
    keywords: "introduction home",
  },
  {
    id: "page-quickstart",
    label: "Quickstart",
    group: "Pages",
    icon: <FileText />,
    keywords: "setup install",
  },
  {
    id: "page-api-reference",
    label: "API Reference",
    group: "Pages",
    icon: <FileText />,
    keywords: "endpoints docs",
  },
  {
    id: "action-shortcuts",
    label: "Keyboard shortcuts",
    group: "Actions",
    icon: <Keyboard />,
    shortcut: "?",
    keywords: "hotkeys keys",
  },
  {
    id: "action-agent",
    label: "Open agent",
    group: "Actions",
    icon: <Sparkles />,
    shortcut: "⌘J",
    keywords: "assistant chat",
  },
  {
    id: "action-invite",
    label: "Invite members",
    group: "Actions",
    icon: <Mail />,
    keywords: "team people email",
  },
  {
    id: "action-theme",
    label: "Switch theme",
    group: "Actions",
    icon: <Moon />,
    keywords: "dark light appearance",
  },
  {
    id: "settings-site",
    label: "Site settings",
    group: "Settings",
    icon: <Settings />,
    keywords: "configuration",
  },
  {
    id: "settings-domain",
    label: "Domain setup",
    group: "Settings",
    icon: <Globe />,
    keywords: "custom domain",
  },
]

function highlight(text: string, query: string) {
  const needle = query.trim()
  if (!needle) return text
  const index = text.toLowerCase().indexOf(needle.toLowerCase())
  if (index < 0) return text
  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-sm bg-selection px-0.5 text-foreground">
        {text.slice(index, index + needle.length)}
      </mark>
      {text.slice(index + needle.length)}
    </>
  )
}

function CommandPalette({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  commands = defaultCommands,
  placeholder = "Search pages or actions",
  emptyLabel = "No commands found",
  title = "Command palette",
  description = "Search pages, actions, and settings.",
  enableShortcut = true,
  onSelect,
  ariaLabel = "Commands",
  className,
}: CommandPaletteProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen
  const [query, setQuery] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [paletteNode, setPaletteNode] = React.useState<HTMLDivElement | null>(
    null
  )
  const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([])
  const baseId = React.useId().replace(/:/g, "")
  const listboxId = `${baseId}-listbox`

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [open, onOpenChange]
  )

  React.useEffect(() => {
    if (!enableShortcut) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [enableShortcut, setOpen])

  React.useEffect(() => {
    if (!isOpen) setQuery("")
  }, [isOpen])

  React.useEffect(() => {
    if (!isOpen || !paletteNode) return
    paletteNode
      .querySelector<HTMLInputElement>('[data-slot="command-input"]')
      ?.focus()
  }, [isOpen, paletteNode])

  const groups = React.useMemo(() => {
    const order: string[] = []
    const map = new Map<string, CommandPaletteCommand[]>()
    for (const command of commands) {
      if (!map.has(command.group)) {
        map.set(command.group, [])
        order.push(command.group)
      }
      map.get(command.group)!.push(command)
    }
    return order.map((label) => ({
      label,
      commands: map.get(label)!,
    }))
  }, [commands])

  const needle = query.trim().toLowerCase()
  const filteredGroups = React.useMemo(
    () =>
      groups
        .map((group) => ({
          label: group.label,
          commands: group.commands.filter((command) => {
            if (!needle) return true
            return `${command.label} ${command.group} ${command.keywords ?? ""}`
              .toLowerCase()
              .includes(needle)
          }),
        }))
        .filter((group) => group.commands.length > 0),
    [groups, needle]
  )

  const flat = React.useMemo(
    () => filteredGroups.flatMap((group) => group.commands),
    [filteredGroups]
  )
  const indexById = React.useMemo(
    () => new Map(flat.map((command, index) => [command.id, index])),
    [flat]
  )
  const activeCommandIndex = flat.length
    ? Math.min(activeIndex, flat.length - 1)
    : -1

  React.useEffect(() => {
    setActiveIndex(0)
  }, [needle, isOpen])

  const activeOptionId =
    activeCommandIndex >= 0
      ? `${baseId}-option-${activeCommandIndex}`
      : undefined

  React.useEffect(() => {
    if (!isOpen || !paletteNode) return
    const input = paletteNode.querySelector<HTMLInputElement>(
      '[data-slot="command-input"]'
    )
    if (!input) return
    const sync = () => {
      if (input.getAttribute("aria-controls") !== listboxId) {
        input.setAttribute("aria-controls", listboxId)
      }
      if (input.getAttribute("aria-expanded") !== "true") {
        input.setAttribute("aria-expanded", "true")
      }
      if (activeOptionId) {
        if (input.getAttribute("aria-activedescendant") !== activeOptionId) {
          input.setAttribute("aria-activedescendant", activeOptionId)
        }
      } else if (input.hasAttribute("aria-activedescendant")) {
        input.removeAttribute("aria-activedescendant")
      }
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(input, {
      attributes: true,
      attributeFilter: ["aria-controls", "aria-activedescendant", "aria-expanded"],
    })
    return () => {
      observer.disconnect()
      input.removeAttribute("aria-controls")
      input.removeAttribute("aria-activedescendant")
    }
  }, [isOpen, paletteNode, listboxId, activeOptionId])

  React.useEffect(() => {
    if (!isOpen || !paletteNode || activeCommandIndex < 0) return
    const node = optionRefs.current[activeCommandIndex]
    if (node && typeof node.scrollIntoView === "function") {
      node.scrollIntoView({ block: "nearest" })
    }
  }, [isOpen, paletteNode, activeCommandIndex, needle])

  const select = (command: CommandPaletteCommand) => {
    command.onSelect?.()
    onSelect?.(command)
    setOpen(false)
  }

  const handleInput = (event: React.FormEvent<HTMLDivElement>) => {
    const target = event.target
    if (target instanceof HTMLInputElement) setQuery(target.value)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      event.stopPropagation()
      if (!flat.length) return
      setActiveIndex(
        (activeCommandIndex + 1) % flat.length
      )
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      event.stopPropagation()
      if (!flat.length) return
      setActiveIndex(
        (activeCommandIndex - 1 + flat.length) % flat.length
      )
    } else if (event.key === "Enter") {
      if (event.nativeEvent.isComposing) return
      const command = flat[activeCommandIndex]
      if (!command) return
      event.preventDefault()
      event.stopPropagation()
      select(command)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      {trigger ? <DialogTrigger render={trigger} /> : null}
      <DialogContent
        showCloseButton={false}
        className={cn(
          "top-[12vh] translate-y-0 gap-0 p-0 sm:max-w-[560px]",
          className
        )}
      >
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">
          {description}
        </DialogDescription>
        <div
          ref={setPaletteNode}
          data-slot="command-palette"
          data-component="command-palette"
          className="flex min-h-0 flex-col"
          onKeyDownCapture={handleKeyDown}
        >
          <div
            className="relative border-b border-border"
            onInputCapture={handleInput}
          >
            <span
              className="pointer-events-none absolute top-1/2 left-3 z-10 -translate-y-1/2 text-icon [&_svg]:size-4"
              aria-hidden="true"
            >
              <Search />
            </span>
            <Command
              items={[]}
              open={false}
              placeholder={placeholder}
              inputClassName="h-11 w-full border-0 bg-transparent pr-3 pl-9 text-body shadow-none"
            />
          </div>
          <div
            id={listboxId}
            data-slot="command-palette-list"
            role="listbox"
            aria-label={ariaLabel}
            className="max-h-[340px] min-h-0 overflow-y-auto p-1"
          >
            {flat.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-1 px-4 py-10 text-center">
                <p className="text-body text-foreground">{emptyLabel}</p>
                <p className="text-meta-sm text-muted-foreground">
                  {needle
                    ? `No matches for "${query.trim()}".`
                    : "Try a different keyword."}
                </p>
              </div>
            ) : (
              filteredGroups.map((group) => (
                <div
                  key={group.label}
                  role="group"
                  aria-label={group.label}
                  data-slot="command-palette-group"
                  className="flex flex-col"
                >
                  <div className="px-2 pt-2 pb-1 text-meta text-muted-foreground">
                    {group.label}
                  </div>
                  {group.commands.map((command) => {
                    const index = indexById.get(command.id) ?? 0
                    const active = index === activeCommandIndex
                    return (
                      <button
                        key={command.id}
                        ref={(node) => {
                          optionRefs.current[index] = node
                        }}
                        id={`${baseId}-option-${index}`}
                        type="button"
                        role="option"
                        aria-selected={active}
                        data-slot="command-palette-item"
                        data-active={active ? "" : undefined}
                        onMouseMove={() => setActiveIndex(index)}
                        onClick={() => select(command)}
                        className={cn(
                          "flex h-8 w-full cursor-default items-center gap-2 rounded-sm px-2 text-left text-body text-muted-foreground outline-none",
                          active && "bg-accent text-foreground"
                        )}
                      >
                        {command.icon ? (
                          <span
                            className="shrink-0 text-icon [&_svg]:size-4"
                            aria-hidden="true"
                          >
                            {command.icon}
                          </span>
                        ) : null}
                        <span className="min-w-0 flex-1 truncate">
                          {highlight(command.label, query)}
                        </span>
                        {command.shortcut ? (
                          <Kbd className="shrink-0">{command.shortcut}</Kbd>
                        ) : null}
                      </button>
                    )
                  })}
                </div>
              ))
            )}
          </div>
          <div
            data-slot="command-palette-footer"
            className="flex h-9 shrink-0 items-center gap-4 border-t border-border px-3 text-meta-sm text-muted-foreground"
          >
            <span className="mr-auto flex items-center gap-1.5">
              <Kbd>Esc</Kbd>
              <span>Close</span>
            </span>
            <span className="flex items-center gap-1.5">
              <KbdGroup>
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
              </KbdGroup>
              <span>Move</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>↵</Kbd>
              <span>Select</span>
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export { CommandPalette, defaultCommands as defaultCommandPaletteCommands }
