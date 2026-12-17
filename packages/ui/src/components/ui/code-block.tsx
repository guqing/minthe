"use client"

import * as React from "react"
import { Check, ChevronDown, ChevronUp, Copy, WrapText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/cn"

export type CodeBlockTab = {
  id: string
  label: string
  code: string
  language?: string
}

export type CodeBlockProps = {
  code?: string
  language?: string
  title?: React.ReactNode
  tabs?: CodeBlockTab[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  lineMarks?: number[]
  wrap?: boolean
  defaultWrap?: boolean
  onWrapChange?: (wrap: boolean) => void
  collapsible?: boolean
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  maxLines?: number
  languages?: string[]
  showLanguageSelect?: boolean
  showCopy?: boolean
  showWrapToggle?: boolean
  highlight?: boolean
  onCopy?: (code: string) => void
  onLanguageChange?: (language: string) => void
  headerActions?: React.ReactNode
  className?: string
  "aria-label"?: string
}

type ShikiHighlighter = {
  loadLanguage: (language: unknown) => Promise<void>
  codeToHtml: (
    code: string,
    options: {
      lang: string
      theme: string
      transformers?: unknown[]
    }
  ) => string
}

type LanguageLoader = () => Promise<{ default: unknown }>

const MINTHE_SHIKI_THEME = {
  name: "minthe",
  type: "dark" as const,
  colors: {
    "editor.background": "transparent",
    "editor.foreground": "var(--foreground)",
  },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: {
        foreground: "var(--muted-foreground)",
        fontStyle: "italic",
      },
    },
    {
      scope: ["keyword", "storage.type", "storage.modifier", "keyword.control"],
      settings: { foreground: "var(--chart-1)" },
    },
    {
      scope: ["string", "punctuation.definition.string", "markup.inline.raw"],
      settings: { foreground: "var(--success)" },
    },
    {
      scope: [
        "constant.numeric",
        "constant.language",
        "constant.character",
        "support.constant",
      ],
      settings: { foreground: "var(--warning)" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "variable.function",
        "meta.function-call",
      ],
      settings: { foreground: "var(--info)" },
    },
    {
      scope: [
        "entity.name.type",
        "entity.name.class",
        "support.type",
        "support.class",
        "entity.other.inherited-class",
      ],
      settings: { foreground: "var(--chart-2)" },
    },
    {
      scope: ["keyword.operator", "punctuation", "meta.brace"],
      settings: { foreground: "var(--muted-foreground)" },
    },
    {
      scope: [
        "variable",
        "variable.other",
        "entity.name.tag",
        "support.type.property-name",
      ],
      settings: { foreground: "var(--foreground)" },
    },
    {
      scope: ["invalid", "invalid.illegal"],
      settings: { foreground: "var(--destructive)" },
    },
  ],
}

const LANGUAGE_ALIASES: Record<string, string> = {
  ts: "typescript",
  js: "javascript",
  py: "python",
  sh: "shellscript",
  shell: "shellscript",
  zsh: "shellscript",
  md: "markdown",
  yml: "yaml",
}

const LANGUAGE_LOADERS: Record<string, LanguageLoader> = {
  typescript: () => import("shiki/langs/typescript.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  javascript: () => import("shiki/langs/javascript.mjs"),
  jsx: () => import("shiki/langs/jsx.mjs"),
  python: () => import("shiki/langs/python.mjs"),
  bash: () => import("shiki/langs/bash.mjs"),
  shellscript: () => import("shiki/langs/shellscript.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  css: () => import("shiki/langs/css.mjs"),
  html: () => import("shiki/langs/html.mjs"),
  markdown: () => import("shiki/langs/markdown.mjs"),
  sql: () => import("shiki/langs/sql.mjs"),
  yaml: () => import("shiki/langs/yaml.mjs"),
}

const DEFAULT_LANGUAGES = [
  "tsx",
  "ts",
  "jsx",
  "js",
  "json",
  "bash",
  "python",
  "css",
  "html",
  "md",
  "sql",
  "yaml",
]

let highlighterPromise: Promise<ShikiHighlighter> | null = null
const loadedLanguages = new Set<string>()
const languageLoads = new Map<string, Promise<void>>()

function resolveLanguage(language: string | undefined) {
  if (!language) return null
  const normalized = language.toLowerCase()
  const canonical = LANGUAGE_ALIASES[normalized] ?? normalized
  return LANGUAGE_LOADERS[canonical] ? canonical : null
}

async function loadHighlighter(canonical: string): Promise<ShikiHighlighter> {
  const loader = LANGUAGE_LOADERS[canonical]
  if (!loader) throw new Error(`Unsupported language: ${canonical}`)

  if (!highlighterPromise) {
    const [core, javascript] = await Promise.all([
      import("shiki/core"),
      import("shiki/engine/javascript"),
    ])
    highlighterPromise = core.createHighlighterCore({
      themes: [MINTHE_SHIKI_THEME as never],
      langs: [],
      engine: javascript.createJavaScriptRegexEngine(),
    }) as unknown as Promise<ShikiHighlighter>
  }

  const highlighter = await highlighterPromise
  if (!loadedLanguages.has(canonical)) {
    let pending = languageLoads.get(canonical)
    if (!pending) {
      pending = loader()
        .then(async (module) => {
          await highlighter.loadLanguage(module.default)
          loadedLanguages.add(canonical)
        })
        .finally(() => {
          languageLoads.delete(canonical)
        })
      languageLoads.set(canonical, pending)
    }
    await pending
  }
  return highlighter
}

async function highlightCode(
  code: string,
  language: string | undefined,
  lineMarks: number[] | undefined
) {
  const canonical = resolveLanguage(language)
  if (!canonical) return null
  const marks = new Set(lineMarks ?? [])
  try {
    const highlighter = await loadHighlighter(canonical)
    const transformers =
      marks.size > 0
        ? [
            {
              line(
                node: { properties: Record<string, unknown> },
                line: number
              ) {
                if (!marks.has(line)) return
                const existing = node.properties.class
                const existingClass =
                  existing === undefined
                    ? ""
                    : Array.isArray(existing)
                      ? existing.join(" ")
                      : String(existing)
                node.properties.class =
                  `${existingClass} minthe-code-line-marked`.trim()
                node.properties["data-marked"] = ""
              },
            },
          ]
        : undefined
    return highlighter.codeToHtml(code, {
      lang: canonical,
      theme: "minthe",
      transformers,
    })
  } catch (error) {
    highlighterPromise = null
    loadedLanguages.clear()
    languageLoads.clear()
    throw error
  }
}

async function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  if (typeof document === "undefined") {
    throw new Error("Clipboard is unavailable")
  }
  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  document.body.appendChild(textarea)
  textarea.select()
  const copied =
    typeof document.execCommand === "function" && document.execCommand("copy")
  document.body.removeChild(textarea)
  if (!copied) throw new Error("Clipboard is unavailable")
}

function useHighlightedHtml(
  code: string,
  language: string,
  lineMarks: number[] | undefined,
  enabled: boolean
) {
  const marksKey = lineMarks?.join(",") ?? ""
  const [result, setResult] = React.useState<{
    code: string
    language: string
    marksKey: string
    html: string
  } | null>(null)

  React.useEffect(() => {
    if (!enabled || !code) return
    let cancelled = false
    highlightCode(code, language, lineMarks)
      .then((html) => {
        if (cancelled) return
        if (html) {
          setResult({ code, language, marksKey, html })
        }
      })
      .catch(() => {
        // Keep the plain <pre> fallback when highlighting is unavailable.
      })
    return () => {
      cancelled = true
    }
    // lineMarks is represented by marksKey to avoid re-running on new arrays.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, language, marksKey, enabled])

  if (!enabled) return null
  if (
    result &&
    result.code === code &&
    result.language === language &&
    result.marksKey === marksKey
  ) {
    return result.html
  }
  return null
}

function CodeSurface({
  code,
  language,
  lineMarks,
  wrap,
  highlight,
  collapsed,
  maxLines,
}: {
  code: string
  language: string
  lineMarks?: number[]
  wrap: boolean
  highlight: boolean
  collapsed: boolean
  maxLines: number
}) {
  const html = useHighlightedHtml(code, language, lineMarks, highlight)
  const marks = new Set(lineMarks ?? [])
  const lines = code.split("\n")
  const maxHeight = collapsed ? maxLines * 20 + 24 : undefined

  return (
    <div
      data-slot="code-block-body"
      data-collapsed={collapsed ? "" : undefined}
      className="relative overflow-hidden"
    >
      <div
        data-slot="code-block-scroll"
        data-wrap={wrap ? "" : undefined}
        className={cn("overflow-auto", wrap && "whitespace-pre-wrap")}
        style={maxHeight ? { maxHeight: `${maxHeight}px` } : undefined}
      >
        {html ? (
          <div
            data-slot="code-block-highlighted"
            data-highlighted=""
            className={cn(
              "[&_pre]:m-0 [&_pre]:w-full [&_pre]:overflow-visible [&_pre]:bg-transparent [&_pre]:p-3 [&_pre]:font-mono [&_pre]:text-code-sm [&_pre]:leading-5",
              "[&_.line]:inline-block [&_.line]:min-h-5 [&_.line]:min-w-full [&_.minthe-code-line-marked]:bg-accent",
              wrap
                ? "[&_pre]:whitespace-pre-wrap [&_pre]:break-words"
                : "[&_pre]:whitespace-pre"
            )}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <pre
            data-slot="code-block-pre"
            className={cn(
              "m-0 p-3 font-mono text-code-sm leading-5 text-foreground",
              wrap
                ? "w-full whitespace-pre-wrap break-words"
                : "w-max min-w-full whitespace-pre"
            )}
          >
            <code data-slot="code-block-code">
              {lines.map((line, index) => {
                const marked = marks.has(index + 1)
                return (
                  <span
                    key={index}
                    data-slot="code-block-line"
                    data-line={index + 1}
                    data-marked={marked ? "" : undefined}
                    className={cn(
                      "block min-h-5",
                      marked && "bg-accent"
                    )}
                  >
                    {line}
                  </span>
                )
              })}
            </code>
          </pre>
        )}
      </div>
      {collapsed ? (
        <div
          data-slot="code-block-fade"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-card to-transparent"
        />
      ) : null}
    </div>
  )
}

function CodeBlock({
  code = "",
  language = "text",
  title,
  tabs,
  value,
  defaultValue,
  onValueChange,
  lineMarks,
  wrap,
  defaultWrap = false,
  onWrapChange,
  collapsible = false,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  maxLines = 12,
  languages,
  showLanguageSelect,
  showCopy = true,
  showWrapToggle = true,
  highlight = true,
  onCopy,
  onLanguageChange,
  headerActions,
  className,
  "aria-label": ariaLabel,
}: CodeBlockProps) {
  const hasTabs = Boolean(tabs && tabs.length > 0)
  const [internalActiveTab, setInternalActiveTab] = React.useState(
    defaultValue ?? tabs?.[0]?.id ?? ""
  )
  React.useEffect(() => {
    if (value === undefined && tabs && tabs.length > 0) {
      const exists = tabs.some((tab) => tab.id === internalActiveTab)
      if (!exists) setInternalActiveTab(tabs[0].id)
    }
  }, [tabs, internalActiveTab, value])

  const activeTabId =
    value !== undefined
      ? value
      : hasTabs
        ? internalActiveTab
        : ""
  const activeTab = hasTabs
    ? (tabs?.find((tab) => tab.id === activeTabId) ?? tabs?.[0])
    : undefined
  const activeCode = hasTabs ? (activeTab?.code ?? "") : code

  const [internalLanguage, setInternalLanguage] = React.useState(language)
  React.useEffect(() => {
    setInternalLanguage(language)
  }, [language])
  const [languageOverrides, setLanguageOverrides] = React.useState<
    Record<string, string>
  >({})
  const activeLanguage = hasTabs
    ? activeTab
      ? (languageOverrides[activeTab.id] ?? activeTab.language ?? language)
      : language
    : internalLanguage

  const [internalWrap, setInternalWrap] = React.useState(defaultWrap)
  const wrapState = wrap ?? internalWrap
  const [internalCollapsed, setInternalCollapsed] =
    React.useState(defaultCollapsed)
  const collapsedState = collapsed ?? internalCollapsed

  const [copyState, setCopyState] = React.useState<
    "idle" | "copied" | "error"
  >("idle")
  const copyTimer = React.useRef<number | null>(null)
  React.useEffect(() => {
    return () => {
      if (copyTimer.current !== null) {
        window.clearTimeout(copyTimer.current)
      }
    }
  }, [])

  const lineCount = Math.max(1, activeCode.split("\n").length)
  const canCollapse = collapsible && lineCount > maxLines

  const showSelect =
    showLanguageSelect === undefined
      ? Boolean(languages && languages.length > 0)
      : showLanguageSelect
  const languageOptions = Array.from(
    new Set(
      [
        activeLanguage,
        ...(languages && languages.length > 0
          ? languages
          : DEFAULT_LANGUAGES),
      ].filter(Boolean)
    )
  )

  async function handleCopy() {
    try {
      await copyText(activeCode)
      setCopyState("copied")
      onCopy?.(activeCode)
    } catch {
      setCopyState("error")
    }
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 1800)
  }

  function handleWrapChange() {
    const next = !wrapState
    if (wrap === undefined) setInternalWrap(next)
    onWrapChange?.(next)
  }

  function handleCollapsedChange() {
    const next = !collapsedState
    if (collapsed === undefined) setInternalCollapsed(next)
    onCollapsedChange?.(next)
  }

  function handleLanguageChange(next: string) {
    if (hasTabs && activeTab) {
      setLanguageOverrides((previous) => ({
        ...previous,
        [activeTab.id]: next,
      }))
    } else {
      setInternalLanguage(next)
    }
    onLanguageChange?.(next)
  }

  const header = (
    <div
      data-slot="code-block-header"
      className="flex min-h-10 items-center justify-between gap-2 border-b border-border bg-muted/40 px-2 py-1"
    >
      <div
        data-slot="code-block-heading"
        className="flex min-w-0 flex-1 items-center gap-2"
      >
        {hasTabs ? (
          <TabsList
            variant="line"
            data-component="code-block-tabs"
            className="h-7 max-w-full justify-start gap-1 overflow-x-auto bg-transparent p-0"
          >
            {tabs?.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                data-component="code-block-tab"
                className="h-7 flex-none px-2"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        ) : (
          <span
            data-slot="code-block-title"
            className="truncate font-mono text-meta-sm text-muted-foreground"
          >
            {title ?? activeLanguage}
          </span>
        )}
      </div>
      <div
        data-slot="code-block-actions"
        className="flex shrink-0 items-center gap-1"
      >
        {headerActions}
        {showSelect ? (
          <span data-slot="code-block-language" className="contents">
            <select
              aria-label="Language"
              data-slot="code-block-language-select"
              value={activeLanguage}
              onChange={(event) => handleLanguageChange(event.target.value)}
              className="h-7 rounded-md border border-transparent bg-transparent px-1.5 font-mono text-meta-sm text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:shadow-focus-ring"
            >
              {languageOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </span>
        ) : null}
        {showWrapToggle ? (
          <span data-slot="code-block-wrap" className="contents">
            <Button
              variant="ghost"
              size="small"
              shape="square"
              aria-label={wrapState ? "Unwrap lines" : "Wrap lines"}
              aria-pressed={wrapState}
              data-wrap={wrapState ? "" : undefined}
              onClick={handleWrapChange}
            >
              <WrapText />
            </Button>
          </span>
        ) : null}
        {showCopy ? (
          <span data-slot="code-block-copy" className="contents">
            <Button
              variant="ghost"
              size="small"
              shape="square"
              aria-label={
                copyState === "copied"
                  ? "Copied"
                  : copyState === "error"
                    ? "Copy failed"
                    : "Copy code"
              }
              data-copy-state={copyState}
              onClick={handleCopy}
            >
              {copyState === "copied" ? <Check /> : <Copy />}
            </Button>
          </span>
        ) : null}
      </div>
    </div>
  )

  const footer = canCollapse ? (
    <div
      data-slot="code-block-footer"
      className="flex items-center justify-center border-t border-border bg-muted/40 px-2 py-1"
    >
      <span data-slot="code-block-collapse" className="contents">
        <Button
          variant="ghost"
          size="small"
          aria-expanded={!collapsedState}
          onClick={handleCollapsedChange}
        >
          {collapsedState ? <ChevronDown /> : <ChevronUp />}
          {collapsedState ? `Show all ${lineCount} lines` : "Collapse"}
        </Button>
      </span>
    </div>
  ) : null

  return (
    <div
      data-slot="code-block"
      data-component="code-block"
      data-collapsed={collapsedState ? "" : undefined}
      role={ariaLabel ? "region" : undefined}
      aria-label={ariaLabel}
      className={cn(
        "w-full overflow-hidden rounded-lg border border-border bg-card text-foreground",
        className
      )}
    >
      {hasTabs ? (
        <Tabs
          value={activeTabId}
          onValueChange={(next) => {
            if (typeof next !== "string") return
            if (value === undefined) setInternalActiveTab(next)
            onValueChange?.(next)
          }}
          className="flex flex-col gap-0"
        >
          {header}
          {tabs?.map((tab) => {
            const tabLanguage =
              languageOverrides[tab.id] ?? tab.language ?? language
            return (
              <TabsContent
                key={tab.id}
                value={tab.id}
                data-component="code-block-panel"
                className="m-0 outline-none"
              >
                <CodeSurface
                  code={tab.code}
                  language={tabLanguage}
                  lineMarks={lineMarks}
                  wrap={wrapState}
                  highlight={highlight}
                  collapsed={collapsedState && canCollapse}
                  maxLines={maxLines}
                />
              </TabsContent>
            )
          })}
        </Tabs>
      ) : (
        <>
          {header}
          <CodeSurface
            code={activeCode}
            language={activeLanguage}
            lineMarks={lineMarks}
            wrap={wrapState}
            highlight={highlight}
            collapsed={collapsedState && canCollapse}
            maxLines={maxLines}
          />
        </>
      )}
      {footer}
    </div>
  )
}

export { CodeBlock }
