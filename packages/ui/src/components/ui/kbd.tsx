import * as React from "react"
import { cn } from "@/lib/cn"

export type KbdSurface = 1 | 2

export interface KbdProps extends React.ComponentProps<"kbd"> {
  meta?: boolean
  ctrl?: boolean
  alt?: boolean
  shift?: boolean
  enter?: boolean
  esc?: boolean
  tab?: boolean
  backspace?: boolean
  space?: boolean
  up?: boolean
  down?: boolean
  left?: boolean
  right?: boolean
  surface?: KbdSurface
}

const kbdClass =
  "inline-block h-[1.5385em] min-w-[1.5385em] cursor-text rounded-kbd border border-(--kbd-stroke,var(--stroke-main-weak)) bg-(--kbd-bg,var(--surface-main-surface-2)) px-[0.3077em] text-center font-sans text-[max(0.8125rem,0.8667em)] leading-[calc(1.5385em-2px)] font-medium tracking-[-0.001em] whitespace-nowrap text-(--kbd-text,var(--text-main-weak)) [print-color-adjust:exact] [&_[data-symbol]~[data-symbol]]:ms-[0.3077em] [&>span+span]:ms-[0.2308em] [&>span>svg]:size-auto [&>span>svg]:overflow-visible [&>span>svg]:text-current data-[surface=1]:bg-surface-main-surface-1 data-[surface=2]:bg-surface-main-surface-2"

function Kbd({
  className,
  children,
  meta,
  ctrl,
  alt,
  shift,
  enter,
  esc,
  tab,
  backspace,
  space,
  up,
  down,
  left,
  right,
  surface,
  ...props
}: KbdProps) {
  const named = {
    enter,
    esc,
    tab,
    backspace,
    space,
    up,
    down,
    left,
    right,
  }
  const activeNamed = Object.entries(named).find(([, value]) => value)?.[0]
  const parts: React.ReactNode[] = []
  if (meta) {
    parts.push(
      <span
        aria-label="Command"
        className="inline-flex items-center"
        data-symbol="⌘"
        key="meta"
        role="img"
      >
        <svg
          aria-hidden="true"
          className="inline-block translate-y-[-0.0769em] align-middle"
          data-component-item="kbd-icon"
          fill="none"
          height="0.6923em"
          viewBox="3 3 18 18"
          width="0.6923em"
        >
          <path
            d="M9 9V6.5C9 5.11929 7.88071 4 6.5 4C5.11929 4 4 5.11929 4 6.5C4 7.88071 5.11929 9 6.5 9H9ZM9 9H15M9 9V15M15 9V6.5C15 5.11929 16.1193 4 17.5 4C18.8807 4 20 5.11929 20 6.5C20 7.88071 18.8807 9 17.5 9H15ZM15 9V15M15 15H9M15 15V17.5C15 18.8807 16.1193 20 17.5 20C18.8807 20 20 18.8807 20 17.5C20 16.1193 18.8807 15 17.5 15H15ZM9 15V17.5C9 18.8807 7.88071 20 6.5 20C5.11929 20 4 18.8807 4 17.5C4 16.1193 5.11929 15 6.5 15H9Z"
            stroke="currentColor"
            strokeLinecap="square"
            strokeWidth="2"
          />
        </svg>
      </span>
    )
  }
  if (ctrl) parts.push(<span data-symbol="⌃" key="ctrl">⌃</span>)
  if (alt) parts.push(<span data-symbol="⌥" key="alt">⌥</span>)
  if (shift) parts.push(<span data-symbol="⇧" key="shift">⇧</span>)
  if (activeNamed) {
    const glyphs: Record<string, string> = {
      enter: "⏎",
      esc: "Esc",
      tab: "⇥",
      backspace: "⌫",
      space: "␣",
      up: "↑",
      down: "↓",
      left: "←",
      right: "→",
    }
    parts.push(<span key={activeNamed}>{glyphs[activeNamed]}</span>)
  }
  if (!activeNamed && children !== undefined && parts.length > 0) {
    parts.push(<span key="content">{children}</span>)
  }

  return (
    <kbd
      data-slot="kbd"
      data-component-item="kbd"
      data-folium-inline=""
      data-surface={surface}
      dir="ltr"
      className={cn(kbdClass, className)}
      {...props}
    >
      {parts.length > 0 ? parts : children}
    </kbd>
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
