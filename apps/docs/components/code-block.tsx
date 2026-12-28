"use client"

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { cn } from "@minthe-ui/ui/cn"

export type CodeBlockTab = {
  id: string
  label: string
  code: string
  language?: string
}

export type DocsCodeBlockProps = {
  code?: string
  tabs?: CodeBlockTab[]
  language?: string
  title?: string
  lineNumbers?: boolean
  collapsible?: boolean
  maxLines?: number
  collapseAfter?: number
  defaultCollapsed?: boolean
  lineMarks?: number[]
  showCopy?: boolean
  showWrapToggle?: boolean
  className?: string
  "aria-label"?: string
}

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "default",
  "const",
  "let",
  "var",
  "function",
  "return",
  "type",
  "interface",
  "extends",
  "implements",
  "new",
  "if",
  "else",
  "for",
  "while",
  "switch",
  "case",
  "break",
  "continue",
  "async",
  "await",
  "true",
  "false",
  "null",
  "undefined",
  "void",
  "typeof",
  "as",
  "in",
  "of",
  "class",
  "static",
  "public",
  "private",
  "readonly",
  "throw",
  "try",
  "catch",
])

type Token = { text: string; className?: string }

const SHELL_KEYWORDS = new Set([
  "if",
  "then",
  "else",
  "elif",
  "fi",
  "for",
  "in",
  "do",
  "done",
  "while",
  "case",
  "esac",
  "function",
  "export",
  "local",
  "return",
  "set",
  "source",
])

function tokenizeShellLine(line: string): Token[] {
  const tokens: Token[] = []
  const push = (text: string, className?: string) => {
    if (text) tokens.push({ text, className })
  }
  let i = 0
  let atCommandStart = true
  while (i < line.length) {
    const ch = line[i] ?? ""
    if (ch === "#") {
      const previous = i === 0 ? "" : (line[i - 1] ?? "")
      if (i === 0 || /[\s;|&(]/.test(previous)) {
        push(line.slice(i), "text-text-main-weak")
        break
      }
    }
    if (ch === "'" || ch === '"' || ch === "`") {
      let j = i + 1
      while (j < line.length) {
        if (line[j] === "\\" && ch !== "'") {
          j += 2
          continue
        }
        if (line[j] === ch) {
          j += 1
          break
        }
        j += 1
      }
      push(line.slice(i, j), "text-brand-11")
      i = j
      atCommandStart = false
      continue
    }
    if (ch === "$") {
      let j = i + 1
      if (line[j] === "{") {
        let depth = 1
        j += 1
        while (j < line.length && depth > 0) {
          if (line[j] === "{") depth += 1
          else if (line[j] === "}") depth -= 1
          j += 1
        }
      } else {
        while (j < line.length && /[A-Za-z0-9_]/.test(line[j] ?? "")) j += 1
      }
      push(line.slice(i, j), "text-blue-11")
      i = j
      continue
    }
    if (ch === ";" || ch === "|" || ch === "&") {
      push(ch, "text-text-main-weak")
      atCommandStart = true
      i += 1
      continue
    }
    if (/\s/.test(ch)) {
      let j = i
      while (j < line.length && /\s/.test(line[j] ?? "")) j += 1
      push(line.slice(i, j))
      i = j
      continue
    }
    let j = i
    while (j < line.length && !/[\s'"`$;|&]/.test(line[j] ?? "")) j += 1
    const word = line.slice(i, j)
    if (atCommandStart) {
      push(
        word,
        SHELL_KEYWORDS.has(word) ? "text-violet-11" : "text-text-main-strong"
      )
    } else if (word.startsWith("-") && word.length > 1) {
      push(word, "text-text-main-weak")
    } else {
      push(word, "text-brand-11")
    }
    atCommandStart = false
    i = j
  }
  return tokens
}

function tokenizeLine(line: string, language: string): Token[] {
  if (!line) return [{ text: " " }]
  const tokens: Token[] = []
  const push = (text: string, className?: string) => {
    if (!text) return
    tokens.push({ text, className })
  }
  const isShell = ["bash", "sh", "shell", "zsh"].includes(language)
  const isCss = language === "css"
  const isMarkup = ["html", "xml", "md", "markdown"].includes(language)

  if (isShell) return tokenizeShellLine(line)

  const pattern = isCss
    ? /(\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|([A-Za-z-]+)(?=\s*:)|([{}();:,])/g
    : isMarkup
      ? /(<!--.*?-->)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(<\/?)([A-Za-z][A-Za-z0-9.-]*)|([A-Za-z-]+)(?==)|([{}()<>/=;:,.])/g
      : /(\/\/.*$)|(\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b([A-Za-z_$][A-Za-z0-9_$]*)\b|(<\/?)([A-Za-z][A-Za-z0-9.]*)|(=>|[{}()[\]<>.,;:=?+*/&|!-])/g

  let lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      push(line.slice(lastIndex, match.index))
    }
    if (isCss) {
      const [full, comment, str, prop, punct] = match
      if (comment) push(comment, "text-text-main-weak")
      else if (str) push(str, "text-brand-11")
      else if (prop) push(prop, "text-text-main-strong")
      else if (punct) push(punct, "text-text-main-weak")
      else push(full)
    } else if (isMarkup) {
      const [full, comment, str, punctOrTag, tag, attr, punct] = match
      if (comment) push(comment, "text-text-main-weak")
      else if (str) push(str, "text-brand-11")
      else if (punctOrTag) {
        push(punctOrTag, "text-text-main-weak")
        if (tag) push(tag, "text-blue-11")
      }
      else if (attr) push(attr)
      else if (punct) push(punct, "text-text-main-weak")
      else push(full)
    } else {
      const [full, lineComment, blockComment, str, word, tagOpen, tagName, punct] =
        match
      if (lineComment || blockComment) {
        push(full, "text-text-main-weak")
      } else if (str) {
        push(str, "text-brand-11")
      } else if (tagOpen) {
        push(tagOpen, "text-text-main-weak")
        if (tagName) push(tagName, "text-blue-11")
      } else if (word) {
        if (KEYWORDS.has(word)) {
          push(word, "text-violet-11")
        } else if (word[0] && word[0] >= "A" && word[0] <= "Z") {
          push(word, "text-text-main-strong")
        } else {
          push(word)
        }
      } else if (punct) {
        push(
          punct,
          punct === "=>" ? "text-violet-11" : "text-text-main-weak"
        )
      } else {
        push(full)
      }
    }
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < line.length) {
    push(line.slice(lastIndex))
  }
  return tokens
}

function highlightLine(line: string, language: string): ReactNode {
  return tokenizeLine(line, language).map((token, index) =>
    token.className ? (
      <span key={index} className={token.className}>
        {token.text}
      </span>
    ) : (
      <span key={index}>{token.text}</span>
    )
  )
}

async function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  if (typeof document === "undefined") throw new Error("Clipboard unavailable")
  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  document.body.appendChild(textarea)
  textarea.select()
  const ok =
    typeof document.execCommand === "function" && document.execCommand("copy")
  document.body.removeChild(textarea)
  if (!ok) throw new Error("Clipboard unavailable")
}

type ScrollMetrics = {
  overflowX: boolean
  overflowY: boolean
  thumbXWidth: number
  thumbXLeft: number
  trackXWidth: number
  thumbYHeight: number
  thumbYTop: number
  trackYHeight: number
  scrolling: boolean
}

const EMPTY_METRICS: ScrollMetrics = {
  overflowX: false,
  overflowY: false,
  thumbXWidth: 0,
  thumbXLeft: 0,
  trackXWidth: 0,
  thumbYHeight: 0,
  thumbYTop: 0,
  trackYHeight: 0,
  scrolling: false,
}

export function CodeBlock({
  code = "",
  tabs,
  language = "tsx",
  title,
  lineNumbers = true,
  collapsible = true,
  maxLines = 10,
  collapseAfter,
  defaultCollapsed,
  lineMarks,
  showCopy = true,
  className,
  "aria-label": ariaLabel,
}: DocsCodeBlockProps) {
  const hasTabs = Boolean(tabs && tabs.length > 0)
  const [activeTabId, setActiveTabId] = useState(tabs?.[0]?.id ?? "")
  const activeTab = hasTabs
    ? (tabs?.find((tab) => tab.id === activeTabId) ?? tabs?.[0])
    : undefined
  const activeCode = activeTab ? activeTab.code : code
  const activeLanguage = activeTab?.language ?? language
  // Source files end with a newline; the reference renders the last code line,
  // not an extra empty one, and counts that line for "Show all N lines".
  const displayCode = useMemo(
    () => activeCode.replace(/\r\n/g, "\n").replace(/\n$/, ""),
    [activeCode]
  )
  const lines = useMemo(() => displayCode.split("\n"), [displayCode])
  const lineCount = Math.max(1, lines.length)
  const collapseThreshold = collapseAfter ?? maxLines
  const canCollapse = collapsible && lineCount > collapseThreshold
  const [collapsed, setCollapsed] = useState(
    defaultCollapsed ?? (collapsible && lineCount > collapseThreshold)
  )
  const isCollapsed = canCollapse && collapsed
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle"
  )
  const copyTimer = useRef<number | null>(null)
  const rawId = useId()
  const idBase = `code-${rawId.replace(/[^A-Za-z0-9_-]/g, "")}`
  const controlsId = `${idBase}-viewport`
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const viewportRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLPreElement>(null)
  const scrollTimer = useRef<number | null>(null)
  const [metrics, setMetrics] = useState<ScrollMetrics>(EMPTY_METRICS)

  const updateMetrics = useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const { scrollWidth, clientWidth, scrollHeight, clientHeight, scrollLeft, scrollTop } =
      viewport
    const overflowX = scrollWidth > clientWidth + 1
    const overflowY = !isCollapsed && scrollHeight > clientHeight + 1
    const trackXWidth = Math.max(0, clientWidth - 16)
    const trackYHeight = Math.max(0, clientHeight - 16)
    const thumbXWidth = overflowX
      ? Math.max(16, (clientWidth / scrollWidth) * trackXWidth)
      : 0
    const maxScrollX = Math.max(1, scrollWidth - clientWidth)
    const maxLeft = Math.max(0, trackXWidth - thumbXWidth)
    const thumbXLeft = overflowX ? (scrollLeft / maxScrollX) * maxLeft : 0
    const thumbYHeight = overflowY
      ? Math.max(16, (clientHeight / scrollHeight) * trackYHeight)
      : 0
    const maxScrollY = Math.max(1, scrollHeight - clientHeight)
    const maxTop = Math.max(0, trackYHeight - thumbYHeight)
    const thumbYTop = overflowY ? (scrollTop / maxScrollY) * maxTop : 0
    setMetrics((prev) => ({
      overflowX,
      overflowY,
      thumbXWidth,
      thumbXLeft,
      trackXWidth,
      thumbYHeight,
      thumbYTop,
      trackYHeight,
      scrolling: prev.scrolling,
    }))
  }, [isCollapsed])

  useEffect(() => {
    updateMetrics()
    const frame = window.requestAnimationFrame(updateMetrics)
    return () => window.cancelAnimationFrame(frame)
  }, [updateMetrics, activeCode, lineNumbers, hasTabs])

  useEffect(() => {
    const viewport = viewportRef.current
    const content = contentRef.current
    if (!viewport) return
    const onScroll = () => {
      updateMetrics()
      setMetrics((prev) => (prev.scrolling ? prev : { ...prev, scrolling: true }))
      if (scrollTimer.current !== null) window.clearTimeout(scrollTimer.current)
      scrollTimer.current = window.setTimeout(() => {
        setMetrics((prev) => ({ ...prev, scrolling: false }))
      }, 900)
    }
    viewport.addEventListener("scroll", onScroll, { passive: true })
    const observer = new ResizeObserver(() => updateMetrics())
    observer.observe(viewport)
    if (content) observer.observe(content)
    return () => {
      viewport.removeEventListener("scroll", onScroll)
      observer.disconnect()
      if (scrollTimer.current !== null) window.clearTimeout(scrollTimer.current)
    }
  }, [updateMetrics])

  useEffect(() => {
    if (!canCollapse && collapsed) setCollapsed(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canCollapse])

  useEffect(() => {
    return () => {
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    }
  }, [])

  async function handleCopy() {
    try {
      await copyText(displayCode)
      setCopyState("copied")
    } catch {
      setCopyState("error")
    }
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 1800)
  }

  function startDrag(axis: "x" | "y", event: React.PointerEvent<HTMLDivElement>) {
    const viewport = viewportRef.current
    if (!viewport) return
    event.preventDefault()
    event.stopPropagation()
    const startClient = axis === "x" ? event.clientX : event.clientY
    const startScroll = axis === "x" ? viewport.scrollLeft : viewport.scrollTop
    const onMove = (moveEvent: PointerEvent) => {
      const delta =
        (axis === "x" ? moveEvent.clientX : moveEvent.clientY) - startClient
      if (axis === "x") {
        const maxScroll = viewport.scrollWidth - viewport.clientWidth
        const maxLeft = Math.max(1, metrics.trackXWidth - metrics.thumbXWidth)
        viewport.scrollLeft = startScroll + (delta / maxLeft) * maxScroll
      } else {
        const maxScroll = viewport.scrollHeight - viewport.clientHeight
        const maxTop = Math.max(1, metrics.trackYHeight - metrics.thumbYHeight)
        viewport.scrollTop = startScroll + (delta / maxTop) * maxScroll
      }
    }
    const onUp = () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
  }

  const digits = String(lineCount).length
  const marks = new Set(lineMarks ?? [])
  const codeFontClass =
    "@container/cb relative min-h-0 min-w-0"
  const copyButtonClass =
    "relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-6 py-1 text-14-bold text-text-main-base outline-hidden hover:bg-surface-hover-base focus-visible:shadow-weak-focus [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-base"
  const hasHeader = hasTabs || Boolean(title)
  const activeTabIndex = hasTabs && tabs
    ? Math.max(0, tabs.findIndex((tab) => tab.id === activeTab?.id))
    : 0
  const activeTabDomId = `${idBase}-tab-${activeTabIndex}`

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!tabs || tabs.length === 0) return
    let nextIndex = -1
    if (event.key === "ArrowRight") {
      nextIndex = (activeTabIndex + 1) % tabs.length
    } else if (event.key === "ArrowLeft") {
      nextIndex = (activeTabIndex - 1 + tabs.length) % tabs.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1
    }
    if (nextIndex < 0) return
    event.preventDefault()
    const nextTab = tabs[nextIndex]
    if (!nextTab) return
    setActiveTabId(nextTab.id)
    tabRefs.current[nextIndex]?.focus()
  }

  const copyButton = showCopy ? (
    <button
      type="button"
      aria-label={copyState === "copied" ? "Copied" : "Copy code"}
      onClick={handleCopy}
      className={cn(copyButtonClass, !hasHeader && "absolute top-2 end-2 z-10")}
      data-component-item="code-block-copy"
    >
      {copyState === "copied" ? (
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
          <path
            d="M5 12L10 17L19 8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      ) : (
        <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 16 16" width="16">
          <path
            d="M5.83335 3.16663H3.83335C3.46516 3.16663 3.16669 3.4651 3.16669 3.83329V13.5C3.16669 13.8681 3.46516 14.1666 3.83335 14.1666H12.1667C12.5349 14.1666 12.8334 13.8681 12.8334 13.5V3.83329C12.8334 3.4651 12.5349 3.16663 12.1667 3.16663H10.1667"
            stroke="currentColor"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
          <path
            d="M5.83331 2.50004C5.83331 2.13185 6.13179 1.83337 6.49998 1.83337H9.49998C9.86817 1.83337 10.1666 2.13185 10.1666 2.50004V4.16671C10.1666 4.5349 9.86817 4.83337 9.49998 4.83337H6.49998C6.13179 4.83337 5.83331 4.5349 5.83331 4.16671V2.50004Z"
            stroke="currentColor"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </svg>
      )}
    </button>
  ) : null

  return (
    <div
      data-component-item="code-block"
      data-slot="code-block"
      className={cn(
        "flex min-w-0 flex-col gap-1 rounded-box-8 bg-surface-main-surface-sunken-1 p-1 [print-color-adjust:exact] forced-colors:border",
        className
      )}
    >
      {hasHeader ? (
        <div
          data-component-item="code-block-header"
          className="flex h-7 min-w-0 items-center gap-1"
        >
          {hasTabs ? (
            <div
              role="tablist"
              aria-label={title ?? "Code tabs"}
              onKeyDown={handleTabKeyDown}
              className="flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto ps-1.5"
            >
              {tabs?.map((tab, index) => {
                const active = tab.id === activeTab?.id
                const tabDomId = `${idBase}-tab-${index}`
                return (
                  <button
                    key={tab.id}
                    ref={(node) => {
                      tabRefs.current[index] = node
                    }}
                    id={tabDomId}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={controlsId}
                    data-component-item="code-block-tab"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveTabId(tab.id)}
                    className={cn(
                      "relative z-1 flex h-9 shrink-0 items-center justify-center rounded-6 px-0.5 py-1 text-14-bold whitespace-nowrap outline-hidden transition-colors duration-150 hover:text-text-main-base focus-visible:shadow-focus-ring motion-reduce:transition-none",
                      active
                        ? "text-text-main-strong after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-stroke-main-stronger after:content-['']"
                        : "text-text-main-weak"
                    )}
                  >
                    <span className="px-1">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div
              data-component-item="code-block-title"
              className="min-w-0 flex-1 truncate ps-1.5 pe-1 text-start text-15-regular text-text-main-weak"
            >
              {title}
            </div>
          )}
          {showCopy ? (
            <div
              data-component-item="code-block-actions"
              className="ms-auto flex shrink-0 items-center gap-px print:hidden"
            >
              {copyButton}
              <span aria-live="polite" className="sr-only select-none">
                {copyState === "copied" ? "Copied to clipboard" : ""}
              </span>
            </div>
          ) : null}
        </div>
      ) : null}

      <div
        data-component-item="code-block-content"
        className={cn(
          "group/code @container/cb relative flex min-h-0 min-w-0 flex-col rounded-(--corner-box-8-inset) grow print:h-auto! print:max-h-none! print:block",
          codeFontClass
        )}
      >
        <div
          data-component-item="code-block-card"
          className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-(--corner-box-8-inset) bg-surface-main-surface-0 pe-(--hairline) text-left shadow-weak-no-inset contain-[layout_paint] [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-(--shadow-part-inset) print:block print:overflow-visible print:contain-none forced-colors:border"
        >
          <div
            ref={viewportRef}
            id={controlsId}
            role={hasTabs ? "tabpanel" : "group"}
            aria-label={
              hasTabs ? undefined : (ariaLabel ?? title ?? `${activeLanguage} code`)
            }
            aria-labelledby={hasTabs ? activeTabDomId : undefined}
            data-component-item="code-block-viewport"
            style={{ ["--cb-collapsed" as string]: maxLines }}
            className={cn(
              "min-h-0 flex-1 scrollbar-none rounded-(--corner-box-8-inset) print:max-h-none print:overflow-visible [&::-webkit-scrollbar]:hidden",
              isCollapsed
                ? "max-h-[calc(var(--cb-collapsed)*1.75rem+0.5rem)] overflow-y-hidden"
                : "overflow-auto"
            )}
          >
            <pre
              ref={contentRef}
              tabIndex={0}
              data-component-item="code-block-code"
              className={cn(
                "m-0 block w-full rounded-(--corner-box-8-inset) py-1 font-mono text-13-mono tab-4 whitespace-pre text-text-main-base outline-hidden focus-visible:shadow-focus-ring forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2",
                lineNumbers ? "pe-3" : "px-3"
              )}
              style={{ lineHeight: "1.75rem" }}
            >
              <code className="block w-max min-w-full">
                {lines.map((line, index) => {
                  const lineNumber = index + 1
                  const marked = marks.has(lineNumber)
                  return (
                    <span
                      key={index}
                      className={cn(
                        "flex min-h-[1.75rem]",
                        marked &&
                          "bg-brand-a2 shadow-[inset_1px_0_0_var(--brand-a8)]"
                      )}
                    >
                      {lineNumbers ? (
                        <span
                          aria-hidden="true"
                          className="sticky left-0 z-[1] shrink-0 select-none bg-surface-main-surface-0 pe-[1.125rem] ps-[0.375rem] text-right text-text-main-weak"
                          style={{
                            width: `calc(max(1.25rem, ${digits}ch) + 1.5rem)`,
                          }}
                        >
                          {lineNumber}
                        </span>
                      ) : null}
                      <span className="whitespace-pre">
                        {highlightLine(line, activeLanguage)}
                      </span>
                    </span>
                  )
                })}
              </code>
            </pre>
          </div>

          {!hasHeader ? copyButton : null}
          {!hasHeader ? (
            <span aria-live="polite" className="sr-only select-none">
              {copyState === "copied" ? "Copied to clipboard" : ""}
            </span>
          ) : null}

          <div
            aria-hidden="true"
            data-component-item="code-block-scrollbar"
            data-orientation="horizontal"
            data-overflow={metrics.overflowX ? "" : undefined}
            data-scrolling={metrics.scrolling ? "" : undefined}
            className="group/scrollbar pointer-events-none absolute inset-x-2 bottom-px z-2 flex h-2 cursor-interactive items-center opacity-0 transition-opacity duration-150 motion-reduce:transition-none print:hidden group-hover/code:data-overflow:pointer-events-auto group-hover/code:data-overflow:opacity-100 data-overflow:data-scrolling:opacity-100"
          >
            <div
              data-component-item="code-block-scrollbar-thumb"
              data-orientation="horizontal"
              onPointerDown={(event) => startDrag("x", event)}
              style={{
                width: `${metrics.thumbXWidth}px`,
                transform: `translateX(${metrics.thumbXLeft}px)`,
              }}
              className="absolute inset-y-0 left-0 flex cursor-interactive touch-none items-center before:h-0.75 before:w-full before:rounded-full before:bg-icon-main-base before:transition-colors group-hover/scrollbar:before:bg-text-main-base motion-reduce:before:transition-none forced-colors:before:bg-[CanvasText]"
            />
          </div>
          <div
            aria-hidden="true"
            data-component-item="code-block-scrollbar"
            data-orientation="vertical"
            data-overflow={metrics.overflowY ? "" : undefined}
            data-scrolling={metrics.scrolling ? "" : undefined}
            className="group/scrollbar-y pointer-events-none absolute inset-y-2 end-px z-2 flex w-2 cursor-interactive flex-col items-center opacity-0 transition-opacity duration-150 motion-reduce:transition-none print:hidden group-hover/code:data-overflow:pointer-events-auto group-hover/code:data-overflow:opacity-100 data-overflow:data-scrolling:opacity-100"
          >
            <div
              data-component-item="code-block-scrollbar-thumb"
              data-orientation="vertical"
              onPointerDown={(event) => startDrag("y", event)}
              style={{
                height: `${metrics.thumbYHeight}px`,
                transform: `translateY(${metrics.thumbYTop}px)`,
              }}
              className="absolute inset-x-0 top-0 flex cursor-interactive touch-none flex-col items-center before:h-full before:w-0.75 before:rounded-full before:bg-icon-main-base before:transition-colors group-hover/scrollbar-y:before:bg-text-main-base motion-reduce:before:transition-none forced-colors:before:bg-[CanvasText]"
            />
          </div>
        </div>
      </div>

      {canCollapse ? (
        <button
          type="button"
          aria-controls={controlsId}
          aria-expanded={!isCollapsed}
          data-component-item="code-block-expand"
          onClick={() => setCollapsed((value) => !value)}
          className="group/expand relative flex h-7 w-full cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold text-text-main-base outline-hidden select-none focus-visible:shadow-focus-ring print:hidden [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-text-main-weak hover:bg-surface-hover-base hover:text-text-main-strong hover:[&>svg]:text-text-main-base"
        >
          {isCollapsed ? (
            <svg aria-hidden="true" data-component-item="code-block-expand-icon" fill="none" height="16" viewBox="0 0 16 16" width="16">
              <path
                d="M8 4.5V8M8 8V11.5M8 8H4.5M8 8H11.5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
          ) : (
            <svg aria-hidden="true" data-component-item="code-block-expand-icon" fill="none" height="16" viewBox="0 0 16 16" width="16">
              <path
                d="M4.5 8H11.5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
          )}
          <span className="px-1" data-component-item="code-block-expand-label">
            {isCollapsed ? `Show all ${lineCount} lines` : "Show less"}
          </span>
        </button>
      ) : null}
    </div>
  )
}

export function CodeTabs({
  tabs,
  ...props
}: Omit<DocsCodeBlockProps, "code" | "tabs"> & { tabs: CodeBlockTab[] }) {
  return <CodeBlock tabs={tabs} {...props} />
}

export function InstallCommand({
  slug,
  command,
  className,
}: {
  slug: string
  command?: string
  className?: string
}) {
  const tabs: CodeBlockTab[] = command
    ? [{ id: "install", label: "Install", language: "bash", code: command }]
    : [
        {
          id: "pnpm",
          label: "pnpm",
          language: "bash",
          code: `pnpm dlx shadcn@latest add @minthe-ui/${slug}`,
        },
        {
          id: "npm",
          label: "npm",
          language: "bash",
          code: `npx shadcn@latest add @minthe-ui/${slug}`,
        },
        {
          id: "yarn",
          label: "yarn",
          language: "bash",
          code: `yarn dlx shadcn@latest add @minthe-ui/${slug}`,
        },
        {
          id: "bun",
          label: "bun",
          language: "bash",
          code: `bunx shadcn@latest add @minthe-ui/${slug}`,
        },
      ]

  return (
    <CodeBlock
      className={className}
      tabs={tabs}
      language="bash"
      collapsible={false}
    />
  )
}
