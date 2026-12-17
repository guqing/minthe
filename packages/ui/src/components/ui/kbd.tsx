import * as React from "react"
import { cn } from "@/lib/cn"

export type KbdSurface = 1 | 2

type SymbolName =
  | "Command"
  | "Control"
  | "Option"
  | "Shift"
  | "Return"
  | "Tab"
  | "Backspace"
  | "Space"
  | "Left"
  | "Up"
  | "Down"
  | "Right"

type SymbolSpec = {
  label: string
  glyph: string
  width: string
  height: string
  viewBox: string
  paths: { d: string; extra?: Record<string, string> }[]
  square?: boolean
}

const SYMBOLS: Record<SymbolName, SymbolSpec> = {
  Command: {
    label: "Command",
    glyph: "⌘",
    width: "0.6923em",
    height: "0.6923em",
    viewBox: "3 3 18 18",
    paths: [
      {
        d: "M9 9V6.5C9 5.11929 7.88071 4 6.5 4C5.11929 4 4 5.11929 4 6.5C4 7.88071 5.11929 9 6.5 9H9ZM9 9H15M9 9V15M15 9V6.5C15 5.11929 16.1193 4 17.5 4C18.8807 4 20 5.11929 20 6.5C20 7.88071 18.8807 9 17.5 9H15ZM15 9V15M15 15H9M15 15V17.5C15 18.8807 16.1193 20 17.5 20C18.8807 20 20 18.8807 20 17.5C20 16.1193 18.8807 15 17.5 15H15ZM9 15V17.5C9 18.8807 7.88071 20 6.5 20C5.11929 20 4 18.8807 4 17.5C4 16.1193 5.11929 15 6.5 15H9Z",
        extra: { strokeLinecap: "square" },
      },
    ],
  },
  Control: {
    label: "Control",
    glyph: "⌃",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M5 14L12 7L19 14",
        extra: { strokeLinecap: "square" },
      },
    ],
  },
  Option: {
    label: "Option",
    glyph: "⌥",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M4 5H6.83935C7.55707 5 8.21976 5.38457 8.57584 6.00772L15.4242 17.9923C15.7802 18.6154 16.4429 19 17.1606 19H20M20 5H16",
        extra: { strokeLinecap: "round", strokeLinejoin: "round" },
      },
    ],
  },
  Shift: {
    label: "Shift",
    glyph: "⇧",
    width: "0.8403em",
    height: "0.7364em",
    viewBox: "1.076 1.854 21.847 19.146",
    paths: [
      {
        d: "M2.40406 11.2615L11.3257 3.11564C11.7076 2.76695 12.2924 2.76695 12.6743 3.11564L21.5959 11.2615C22.2702 11.8771 21.8347 13 20.9217 13H17V18C17 19.1046 16.1046 20 15 20H9C7.89543 20 7 19.1046 7 18V13H3.07832C2.16535 13 1.72984 11.8771 2.40406 11.2615Z",
        extra: { strokeLinecap: "square", strokeLinejoin: "round" },
      },
    ],
  },
  Return: {
    label: "Return",
    glyph: "⏎",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M20 5V13C20 14.1046 19.1046 15 18 15H5",
        extra: { strokeLinecap: "round", strokeLinejoin: "round" },
      },
      {
        d: "M8 11L4 15L8 19",
        extra: { strokeLinecap: "round", strokeLinejoin: "round" },
      },
    ],
  },
  Tab: {
    label: "Tab",
    glyph: "⇥",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M4 12H16M12 8L16 12L12 16M20 6V18",
        extra: { strokeLinecap: "round", strokeLinejoin: "round" },
      },
    ],
  },
  Backspace: {
    label: "Backspace",
    glyph: "⌫",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M9 5H20V19H9L3 12L9 5ZM11 9L16 15M16 9L11 15",
        extra: { strokeLinecap: "round", strokeLinejoin: "round" },
      },
    ],
  },
  Space: {
    label: "Space",
    glyph: "␣",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M4 9V15H20V9",
        extra: { strokeLinecap: "square" },
      },
    ],
  },
  Left: {
    label: "Left arrow",
    glyph: "←",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M19 12H5M9 8L5 12L9 16",
        extra: { strokeLinecap: "round", strokeLinejoin: "round" },
      },
    ],
  },
  Up: {
    label: "Up arrow",
    glyph: "↑",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M12 19V5M8 9L12 5L16 9",
        extra: { strokeLinecap: "round", strokeLinejoin: "round" },
      },
    ],
  },
  Down: {
    label: "Down arrow",
    glyph: "↓",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M12 5V19M8 15L12 19L16 15",
        extra: { strokeLinecap: "round", strokeLinejoin: "round" },
      },
    ],
  },
  Right: {
    label: "Right arrow",
    glyph: "→",
    width: "0.6923em",
    height: "0.6154em",
    viewBox: "3 4 18 16",
    paths: [
      {
        d: "M5 12H19M15 8L19 12L15 16",
        extra: { strokeLinecap: "round", strokeLinejoin: "round" },
      },
    ],
  },
}

const MODIFIER_PROPS = {
  meta: "Command",
  ctrl: "Control",
  alt: "Option",
  shift: "Shift",
} as const

type ModifierKey = keyof typeof MODIFIER_PROPS

const NAMED_KEYS = [
  "backspace",
  "down",
  "enter",
  "esc",
  "left",
  "right",
  "space",
  "tab",
  "up",
] as const

type NamedKey = (typeof NAMED_KEYS)[number]

const NAMED_SYMBOLS: Partial<Record<NamedKey, SymbolName>> = {
  enter: "Return",
  tab: "Tab",
  backspace: "Backspace",
  space: "Space",
  up: "Up",
  down: "Down",
  left: "Left",
  right: "Right",
}

const GLYPH_SYMBOLS: Record<string, SymbolName> = {
  "⌘": "Command",
  "⌃": "Control",
  "⌥": "Option",
  "⇧": "Shift",
  "⏎": "Return",
  "⇥": "Tab",
  "⌫": "Backspace",
  "␣": "Space",
  "←": "Left",
  "↑": "Up",
  "↓": "Down",
  "→": "Right",
}

const WINDOWS_WORDS: Record<SymbolName, string | null> = {
  Command: "Ctrl",
  Control: "Ctrl",
  Option: "Alt",
  Shift: "Shift",
  Return: null,
  Tab: null,
  Backspace: null,
  Space: null,
  Left: null,
  Up: null,
  Down: null,
  Right: null,
}

const macIconBaseClasses =
  "inline-block overflow-clip indent-[-1.5em] align-top tracking-[3em] whitespace-pre text-transparent forced-color-adjust-none"

const symbolWidthClasses: Record<string, { box: string; offset: string }> = {
  "0.6923em": { box: "w-[0.6923em]", offset: "-ms-[0.6923em]" },
  "0.8403em": { box: "w-[0.8403em]", offset: "-ms-[0.8403em]" },
}

function SymbolIcon({ name }: { name: SymbolName }) {
  const spec = SYMBOLS[name]
  const width = symbolWidthClasses[spec.width] ?? symbolWidthClasses["0.6923em"]
  return (
    <>
      <span
        aria-label={spec.label}
        className="win:hidden"
        data-symbol={spec.glyph}
        role="img"
      >
        <span className={cn(macIconBaseClasses, width.box)}>
          {spec.glyph}
        </span>
        <svg
          aria-hidden="true"
          className={cn(
            width.offset,
            "inline-block translate-y-[-0.0769em] align-middle"
          )}
          data-component-item="kbd-icon"
          fill="none"
          height={spec.height}
          viewBox={spec.viewBox}
          width={spec.width}
        >
          {spec.paths.map((path, index) => (
            <path
              key={index}
              d={path.d}
              stroke="currentColor"
              strokeWidth="2"
              {...path.extra}
            />
          ))}
        </svg>
      </span>
    </>
  )
}

type KbdToken =
  | { type: "symbol"; name: SymbolName }
  | { type: "text"; value: string }

function parseChildren(children: React.ReactNode): KbdToken[] | null {
  if (typeof children !== "string" && typeof children !== "number") {
    return null
  }
  const raw = String(children)
  const tokens: KbdToken[] = []
  let buffer = ""
  for (const char of raw) {
    const symbol = GLYPH_SYMBOLS[char]
    if (symbol) {
      if (buffer) {
        tokens.push({ type: "text", value: buffer })
        buffer = ""
      }
      tokens.push({ type: "symbol", name: symbol })
    } else {
      buffer += char
    }
  }
  if (buffer) tokens.push({ type: "text", value: buffer })
  return tokens
}

export interface KbdProps extends Omit<React.ComponentProps<"kbd">, "children"> {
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
  children?: React.ReactNode
}

function Kbd({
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
  className,
  children,
  ...props
}: KbdProps) {
  const modifierFlags: Record<ModifierKey, boolean> = {
    meta: Boolean(meta),
    ctrl: Boolean(ctrl),
    alt: Boolean(alt),
    shift: Boolean(shift),
  }
  const namedFlags: Record<NamedKey, boolean> = {
    enter: Boolean(enter),
    esc: Boolean(esc),
    tab: Boolean(tab),
    backspace: Boolean(backspace),
    space: Boolean(space),
    up: Boolean(up),
    down: Boolean(down),
    left: Boolean(left),
    right: Boolean(right),
  }
  const activeNamed = NAMED_KEYS.find((key) => namedFlags[key])

  const modifierNames: ModifierKey[] = (["meta", "ctrl", "alt", "shift"] as const).filter(
    (key) => modifierFlags[key]
  )

  let tokens: KbdToken[] | null = null
  if (!activeNamed && !modifierNames.length) {
    if (children === null || children === undefined) {
      tokens = []
    } else {
      tokens = parseChildren(children)
    }
  }

  const parsedModifiers: SymbolName[] = []
  const parsedText: string[] = []
  if (tokens) {
    for (const token of tokens) {
      if (token.type === "symbol") {
        const name = token.name
        if (
          name === "Command" ||
          name === "Control" ||
          name === "Option" ||
          name === "Shift"
        ) {
          parsedModifiers.push(name)
        } else {
          parsedText.push(SYMBOLS[name].glyph)
        }
      } else {
        parsedText.push(token.value)
      }
    }
  }

  const macModifiers: SymbolName[] =
    modifierNames.length > 0
      ? modifierNames.map((key) => MODIFIER_PROPS[key])
      : parsedModifiers

  const windowsModifiers: string[] = []
  for (const name of macModifiers) {
    const word = WINDOWS_WORDS[name]
    if (word && !windowsModifiers.includes(word)) {
      windowsModifiers.push(word)
    }
  }

  const namedContent =
    activeNamed === "esc" ? (
      <span>Esc</span>
    ) : activeNamed !== undefined ? (
      <SymbolIcon name={NAMED_SYMBOLS[activeNamed]!} />
    ) : null

  const trailingContent =
    activeNamed !== undefined
      ? namedContent
      : modifierNames.length > 0
        ? children !== undefined && children !== null
          ? <span>{children}</span>
          : null
        : tokens
          ? parsedText.map((value, index) => <span key={index}>{value}</span>)
          : <>{children}</>

  const windowsWordElements: React.ReactNode[] = []
  if (windowsModifiers.length > 0) {
    windowsModifiers.forEach((word, index) => {
      windowsWordElements.push(
        <span key={`word-${word}-${index}`} className="hidden win:inline">
          {word}
        </span>
      )
      const hasMore = index < windowsModifiers.length - 1 || trailingContent !== null
      if (hasMore) {
        windowsWordElements.push(
          <span
            key={`sep-${word}-${index}`}
            aria-hidden="true"
            className="hidden win:inline"
            data-component-item="kbd-separator"
          >
            +
          </span>
        )
      }
    })
  }

  return (
    <kbd
      data-component-item="kbd"
      data-slot="kbd"
      data-surface={surface}
      data-folium-inline=""
      dir="ltr"
      className={cn(
        "inline-block h-[1.5385em] min-w-[1.5385em] cursor-text rounded-kbd border border-(--kbd-stroke,var(--stroke-main-weak)) bg-(--kbd-bg,var(--surface-main-surface-2)) px-[0.3077em] text-center font-sans text-[max(0.8125rem,0.8667em)] leading-[calc(1.5385em-2px)] font-medium tracking-[-0.001em] whitespace-nowrap text-(--kbd-text,var(--text-main-weak)) [print-color-adjust:exact] [&_[data-symbol]~[data-symbol]]:ms-[0.3077em] [&>span+span]:ms-[0.2308em] [&>span>svg]:size-auto [&>span>svg]:overflow-visible [&>span>svg]:text-current data-[surface=1]:bg-surface-main-surface-1 data-[surface=2]:bg-surface-main-surface-2",
        className
      )}
      {...props}
    >
      <>
        {macModifiers.map((name, index) => (
          <SymbolIcon key={`${name}-${index}`} name={name} />
        ))}
        {windowsWordElements}
        {trailingContent}
      </>
    </kbd>
  )
}

function KbdPlatformScript({ nonce }: { nonce?: string }) {
  return (
    <script
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html:
          '(function(){try{var p=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||"";if(/win|linux/i.test(p)&&!/iphone|ipad|ipod/i.test(p))document.documentElement.classList.add("win")}catch(e){}})()',
      }}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <span
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

const KbdNamespace = Object.assign(Kbd, {
  Root: Kbd,
})

export { KbdNamespace as Kbd, KbdPlatformScript, KbdGroup }
