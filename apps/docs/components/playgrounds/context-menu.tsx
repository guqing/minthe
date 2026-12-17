"use client"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@minthe/ui/context-menu"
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

const Copy = () => (
  <Icon>
    <rect height="7.5" rx="2" width="7.5" x="6" y="6" />
    <path d="M10 6V4.5a2 2 0 0 0-2-2H4.5a2 2 0 0 0-2 2V8a2 2 0 0 0 2 2H6" />
  </Icon>
)

const Link = () => (
  <Icon>
    <path d="M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2-2a2.75 2.75 0 0 0-3.9-3.9l-.75.75" />
    <path d="M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2 2a2.75 2.75 0 0 0 3.9 3.9l.75-.75" />
  </Icon>
)

const Pencil = () => (
  <Icon>
    <path d="M2.75 13.25l.6-2.9 7.4-7.4a1.4 1.4 0 0 1 2 0l.9.9a1.4 1.4 0 0 1 0 2l-7.4 7.4Z" />
    <path d="M9.5 4.25l2.25 2.25" />
  </Icon>
)

const Trash = () => (
  <Icon>
    <path d="M2.75 4.5h10.5M6.25 4.5V3h3.5v1.5M12 4.5l-.6 8.75H4.6L4 4.5" />
  </Icon>
)

const triggerClass =
  "flex h-36 w-full max-w-80 items-center justify-center rounded-box-6 bg-surface-main-surface-1 text-14-regular text-text-main-base shadow-weak outline-hidden focus-visible:shadow-weak-focus data-popup-open:bg-surface-hover-base forced-colors:border forced-colors:outline-0 forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-[Highlight] forced-colors:focus-visible:outline-solid"

const code = `import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@minthe/ui/context-menu";

type IconProps = { children: React.ReactNode; className?: string };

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
);

const Copy = () => (
  <Icon>
    <rect height="7.5" rx="2" width="7.5" x="6" y="6" />
    <path d="M10 6V4.5a2 2 0 0 0-2-2H4.5a2 2 0 0 0-2 2V8a2 2 0 0 0 2 2H6" />
  </Icon>
);

const Link = () => (
  <Icon>
    <path d="M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2-2a2.75 2.75 0 0 0-3.9-3.9l-.75.75" />
    <path d="M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2 2a2.75 2.75 0 0 0 3.9 3.9l.75-.75" />
  </Icon>
);

const Pencil = () => (
  <Icon>
    <path d="M2.75 13.25l.6-2.9 7.4-7.4a1.4 1.4 0 0 1 2 0l.9.9a1.4 1.4 0 0 1 0 2l-7.4 7.4Z" />
    <path d="M9.5 4.25l2.25 2.25" />
  </Icon>
);

const Trash = () => (
  <Icon>
    <path d="M2.75 4.5h10.5M6.25 4.5V3h3.5v1.5M12 4.5l-.6 8.75H4.6L4 4.5" />
  </Icon>
);

<ContextMenu>
  <ContextMenuTrigger
    className="${triggerClass}"
    tabIndex={0}
  >
    Right-click here
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>
      <Pencil />
      Rename
    </ContextMenuItem>
    <ContextMenuItem>
      <Copy />
      Duplicate
    </ContextMenuItem>
    <ContextMenuItem>
      <Link />
      Copy link
    </ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">
      <Trash />
      Delete
    </ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`

export function ContextMenuPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Context menu playground preview"
      language="tsx"
      code={code}
      preview={
        <ContextMenu>
          <ContextMenuTrigger className={triggerClass} tabIndex={0}>
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              <Pencil />
              Rename
            </ContextMenuItem>
            <ContextMenuItem>
              <Copy />
              Duplicate
            </ContextMenuItem>
            <ContextMenuItem>
              <Link />
              Copy link
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">
              <Trash />
              Delete
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      }
    />
  )
}
