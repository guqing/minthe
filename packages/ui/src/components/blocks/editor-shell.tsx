"use client"

import * as React from "react"
import {
  ArrowRight,
  Copy,
  Ellipsis,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
  SquareCode,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLinkItem,
  MenuTrigger,
} from "@/components/ui/menu"
import { FileTree, type FileTreeProps } from "./file-tree"
import { Rail } from "./rail"
import { TrialBar } from "./trial-bar"
import { cn } from "@/lib/cn"

export type EditorMoreItem = {
  id: string
  label: string
  icon?: React.ReactNode
  href?: string
  shortcut?: React.ReactNode
  disabled?: boolean
  danger?: boolean
  onSelect?: () => void
}

export type EditorShellProps = {
  title?: string
  defaultTitle?: string
  onTitleChange?: (title: string) => void
  body?: React.ReactNode
  children?: React.ReactNode
  rail?: React.ReactNode
  sidebar?: React.ReactNode
  sidebarProps?: FileTreeProps
  editedLabel?: React.ReactNode
  trialBar?: React.ReactNode | false
  showTrialBar?: boolean
  onExplorePlans?: () => void
  onDismissTrial?: () => void
  onAskAgent?: () => void
  onSearch?: () => void
  onPreview?: () => void
  previewActive?: boolean
  onPublish?: () => void
  moreItems?: EditorMoreItem[]
  onMoreAction?: (id: string) => void
  agentPanel?: React.ReactNode
  className?: string
}

const defaultMoreItems: EditorMoreItem[] = [
  {
    id: "page-settings",
    label: "Page settings",
    icon: <SlidersHorizontal />,
  },
  {
    id: "source-mode",
    label: "Source mode",
    icon: <SquareCode />,
    shortcut: "⌘⇧S",
  },
  { id: "duplicate", label: "Duplicate", icon: <Copy /> },
  { id: "move", label: "Move to", icon: <ArrowRight />, shortcut: "⌘⇧P" },
  {
    id: "delete",
    label: "Move to trash",
    icon: <Trash2 />,
    danger: true,
  },
]

function EditableTitle({
  value,
  defaultValue,
  onChange,
}: {
  value?: string
  defaultValue: string
  onChange?: (title: string) => void
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const ref = React.useRef<HTMLHeadingElement>(null)

  React.useEffect(() => {
    const element = ref.current
    if (
      element &&
      element.textContent !== current &&
      document.activeElement !== element
    ) {
      element.textContent = current
    }
  }, [current])

  return (
    <h1
      ref={ref}
      data-slot="editor-title"
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-label="Page title"
      data-placeholder="Untitled"
      onInput={(event) => {
        const next = event.currentTarget.textContent ?? ""
        if (value === undefined) setInternal(next)
        onChange?.(next)
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault()
          event.currentTarget.blur()
        }
      }}
      className="w-full rounded-sm text-heading text-foreground outline-none focus-visible:shadow-focus-ring empty:before:text-muted-foreground empty:before:content-[attr(data-placeholder)]"
    >
      {current}
    </h1>
  )
}

function EditorShell({
  title,
  defaultTitle = "",
  onTitleChange,
  body,
  children,
  rail,
  sidebar,
  sidebarProps,
  editedLabel = "Edited 2h ago",
  trialBar,
  showTrialBar = true,
  onExplorePlans,
  onDismissTrial,
  onAskAgent,
  onSearch,
  onPreview,
  previewActive = false,
  onPublish,
  moreItems = defaultMoreItems,
  onMoreAction,
  agentPanel,
  className,
}: EditorShellProps) {
  const more = moreItems ?? defaultMoreItems

  return (
    <div
      data-slot="editor-shell"
      data-component="editor-shell"
      className={cn(
        "flex h-dvh min-h-0 w-full overflow-hidden bg-background text-foreground",
        className
      )}
    >
      {rail === undefined ? <Rail activeId="write" /> : rail}
      {sidebar === undefined ? (
        <FileTree {...sidebarProps} />
      ) : (
        sidebar
      )}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        {trialBar === false ? null : (
          trialBar ?? (
            showTrialBar ? (
              <TrialBar
                onExplorePlans={onExplorePlans}
                onDismiss={onDismissTrial}
              />
            ) : null
          )
        )}
        <header
          data-slot="editor-topbar"
          className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-1.5 border-b border-border bg-background px-2 sm:px-3"
        >
          <Button
            type="button"
            variant="ghost"
            size="small"
            aria-label="Ask agent"
            onClick={onAskAgent}
          >
            <Sparkles />
            <span className="hidden lg:inline">Ask agent</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="small"
            aria-label="Search"
            onClick={onSearch}
          >
            <Search />
            <span className="hidden sm:inline">Search</span>
            <Kbd className="hidden md:inline-flex">⌘K</Kbd>
          </Button>
          <div className="ml-auto flex min-w-0 items-center gap-1.5">
            {editedLabel ? (
              <span
                data-slot="editor-edited"
                className="hidden px-2 text-meta text-muted-foreground md:inline"
              >
                {editedLabel}
              </span>
            ) : null}
            <Button
              type="button"
              variant="ghost"
              size="base"
              shape="square"
              aria-label="Preview"
              aria-pressed={previewActive}
              className={cn(previewActive && "bg-accent text-foreground")}
              onClick={onPreview}
            >
              <Play />
            </Button>
            <Button
              type="button"
              variant="primary"
              size="base"
              onClick={onPublish}
            >
              Publish
            </Button>
            <Menu>
              <MenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="base"
                    shape="square"
                    aria-label="More"
                  />
                }
              >
                <Ellipsis />
              </MenuTrigger>
              <MenuContent align="end">
                <MenuGroup>
                  {more.map((item, index) => {
                    const itemClassName = item.danger
                      ? "text-destructive data-highlighted:text-destructive"
                      : undefined
                    const handleClick = () => {
                      item.onSelect?.()
                      onMoreAction?.(item.id)
                    }
                    const content = (
                      <>
                        {item.icon ? (
                          <span
                            className="shrink-0 text-icon"
                            aria-hidden="true"
                          >
                            {item.icon}
                          </span>
                        ) : null}
                        <span className="min-w-0 flex-1 truncate">
                          {item.label}
                        </span>
                        {item.shortcut ? (
                          <span className="ml-auto shrink-0 text-meta-sm text-muted-foreground">
                            {item.shortcut}
                          </span>
                        ) : null}
                      </>
                    )
                    if (item.href) {
                      return (
                        <MenuLinkItem
                          key={item.id}
                          href={item.href}
                          className={itemClassName}
                          onClick={handleClick}
                        >
                          {content}
                        </MenuLinkItem>
                      )
                    }
                    return (
                      <MenuItem
                        key={item.id ?? `${item.label}-${index}`}
                        disabled={item.disabled}
                        className={itemClassName}
                        onClick={handleClick}
                      >
                        {content}
                      </MenuItem>
                    )
                  })}
                </MenuGroup>
              </MenuContent>
            </Menu>
          </div>
        </header>
        <main
          data-slot="editor-canvas"
          className="min-h-0 flex-1 overflow-y-auto bg-background"
        >
          <article className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-8 sm:px-8">
            <EditableTitle
              value={title}
              defaultValue={defaultTitle}
              onChange={onTitleChange}
            />
            <div
              data-slot="editor-body"
              className="flex flex-col gap-4 text-body text-foreground"
            >
              {children ?? body}
            </div>
          </article>
        </main>
      </div>
      {agentPanel}
    </div>
  )
}

export { EditorShell }
