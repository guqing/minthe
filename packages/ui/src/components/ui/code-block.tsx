"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type Token = { content: string; htmlStyle?: Record<string, string> };
type Highlighter = {
  loadLanguage: (language: unknown) => Promise<void>;
  codeToTokens: (
    code: string,
    options: {
      lang: string;
      themes: { light: string; dark: string };
      defaultColor?: "light" | "dark";
    },
  ) => Promise<{ tokens: Token[][] }>;
};

const LANGUAGE_ALIASES: Record<string, string> = {
  ts: "typescript",
  js: "javascript",
  jsx: "jsx",
  tsx: "tsx",
  py: "python",
  sh: "shellscript",
  shell: "shellscript",
  zsh: "shellscript",
  bash: "bash",
  md: "markdown",
  yml: "yaml",
};

const LANGUAGE_LOADERS: Record<string, () => Promise<{ default: unknown }>> = {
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
};

let highlighterPromise: Promise<Highlighter> | null = null;
const loadedLanguages = new Set<string>();
const languageLoads = new Map<string, Promise<void>>();

function resolveLanguage(language: string | undefined) {
  if (!language) return null;
  const normalized = language.toLowerCase();
  const canonical = LANGUAGE_ALIASES[normalized] ?? normalized;
  return LANGUAGE_LOADERS[canonical] ? canonical : null;
}

async function loadHighlighter(canonical: string) {
  const loader = LANGUAGE_LOADERS[canonical];
  if (!loader) throw new Error(`Unsupported language: ${canonical}`);
  if (!highlighterPromise) {
    highlighterPromise = (async () => {
      const [core, engine, lightTheme, darkTheme] = await Promise.all([
        import("shiki/core"),
        import("shiki/engine/javascript"),
        import("shiki/themes/github-light-default.mjs"),
        import("shiki/themes/dark-plus.mjs"),
      ]);
      return (await core.createHighlighterCore({
        themes: [lightTheme.default as never, darkTheme.default as never],
        langs: [],
        engine: engine.createJavaScriptRegexEngine(),
      })) as unknown as Highlighter;
    })();
  }
  const highlighter = await highlighterPromise;
  if (!loadedLanguages.has(canonical)) {
    let pending = languageLoads.get(canonical);
    if (!pending) {
      pending = loader()
        .then(async (module) => {
          await highlighter.loadLanguage(module.default);
          loadedLanguages.add(canonical);
        })
        .finally(() => languageLoads.delete(canonical));
      languageLoads.set(canonical, pending);
    }
    await pending;
  }
  return highlighter;
}

async function highlightCode(code: string, language: string) {
  const canonical = resolveLanguage(language);
  if (!canonical) return null;
  try {
    const highlighter = await loadHighlighter(canonical);
    const result = await highlighter.codeToTokens(code, {
      lang: canonical,
      themes: { light: "github-light-default", dark: "dark-plus" },
      defaultColor: "light",
    });
    return result.tokens;
  } catch {
    highlighterPromise = null;
    loadedLanguages.clear();
    languageLoads.clear();
    return null;
  }
}

function useHighlightedTokens(code: string, language: string) {
  const [result, setResult] = React.useState<{
    code: string;
    language: string;
    tokens: Token[][];
  } | null>(null);
  React.useEffect(() => {
    let cancelled = false;
    highlightCode(code, language).then((tokens) => {
      if (cancelled || !tokens) return;
      setResult({ code, language, tokens });
    });
    return () => {
      cancelled = true;
    };
  }, [code, language]);
  if (result && result.code === code && result.language === language) {
    return result.tokens;
  }
  return null;
}

type LineMarks = {
  add?: number[];
  remove?: number[];
  highlight?: number[];
  focus?: number[];
};

type CodeBlockContextValue = {
  layout: "default" | "inline";
  scheme: "auto" | "dark";
  lineNumbers: boolean;
  wrapped: boolean;
  setWrapped: (wrapped: boolean) => void;
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  collapsedLines: number;
  expandable: boolean;
  activeValue: string;
  setActiveValue: (value: string) => void;
  viewportId: string;
  activeCode: string;
  activeLanguage: string;
  lines: LineMarks | undefined;
};

const CodeBlockContext = React.createContext<CodeBlockContextValue | null>(
  null,
);

function useCodeBlockContext() {
  const context = React.useContext(CodeBlockContext);
  if (!context) {
    throw new Error("CodeBlock parts must be used within <CodeBlock>.");
  }
  return context;
}

function partName(type: unknown): string {
  if (typeof type === "function") {
    const fn = type as { displayName?: string; name?: string };
    return fn.displayName ?? fn.name ?? "";
  }
  if (type && typeof type === "object") {
    try {
      const ref = type as { displayName?: string; name?: string };
      return ref.displayName ?? (typeof ref.name === "string" ? ref.name : "");
    } catch {
      return "";
    }
  }
  return "";
}

function isPart(type: unknown, component: unknown, name: string) {
  return type === component || partName(type) === name;
}

function collectValues(children: React.ReactNode, acc: string[]) {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    const type = child.type;
    const props = child.props as {
      value?: string;
      code?: string;
      language?: string;
      lines?: LineMarks;
      children?: React.ReactNode;
    };
    if (
      isPart(type, CodeBlockTab, "CodeBlockTab") ||
      isPart(type, CodeBlockPanel, "CodeBlockPanel") ||
      typeof props.value === "string"
    ) {
      if (typeof props.value === "string") acc.push(props.value);
    }
    if (props.children) collectValues(props.children, acc);
  });
}

function findActiveCode(
  children: React.ReactNode,
  activeValue: string,
): { code: string; language: string; lines?: LineMarks } {
  let active: { code: string; language: string; lines?: LineMarks } | null =
    null;
  let fallback: { code: string; language: string; lines?: LineMarks } | null =
    null;
  const walk = (node: React.ReactNode, insideActivePanel: boolean) => {
    React.Children.forEach(node, (child) => {
      if (!React.isValidElement(child)) return;
      const type = child.type;
      const props = child.props as {
        value?: string;
        code?: string;
        language?: string;
        lines?: LineMarks;
        children?: React.ReactNode;
      };
      const isCodeBlockCode =
        isPart(type, CodeBlockCode, "CodeBlockCode") ||
        typeof props.code === "string";
      if (isCodeBlockCode) {
        const entry = {
          code: props.code as string,
          language: props.language ?? "text",
          lines: props.lines,
        };
        if (!fallback) fallback = entry;
        if (insideActivePanel && !active) active = entry;
      }
      if (props.children) {
        const isActivePanel =
          props.value === activeValue &&
          (isPart(type, CodeBlockPanel, "CodeBlockPanel") ||
            typeof props.value === "string");
        walk(props.children, insideActivePanel || isActivePanel);
      }
    });
  };
  walk(children, false);
  return active ?? fallback ?? { code: "", language: "text" };
}

export type CodeBlockProps = React.ComponentProps<"div"> & {
  layout?: "default" | "inline";
  lineNumbers?: boolean;
  scheme?: "auto" | "dark";
  expandable?: boolean;
  collapsedLines?: number;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  wrapped?: boolean;
  defaultWrapped?: boolean;
  onWrappedChange?: (wrapped: boolean) => void;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

function CodeBlock({
  layout = "default",
  lineNumbers = true,
  scheme = "auto",
  expandable = false,
  collapsedLines = 12,
  expanded: expandedProp,
  defaultExpanded = false,
  onExpandedChange,
  wrapped: wrappedProp,
  defaultWrapped = false,
  onWrappedChange,
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  style,
  children,
  ...props
}: CodeBlockProps) {
  const values = React.useMemo(() => {
    const acc: string[] = [];
    collectValues(children, acc);
    return acc;
  }, [children]);
  const [internalValue, setInternalValue] = React.useState(
    defaultValue ?? values[0] ?? "",
  );
  const activeValue = valueProp ?? internalValue;
  const [internalExpanded, setInternalExpanded] =
    React.useState(defaultExpanded);
  const expanded = expandedProp ?? internalExpanded;
  const [internalWrapped, setInternalWrapped] = React.useState(defaultWrapped);
  const wrapped = wrappedProp ?? internalWrapped;
  const viewportId = React.useId();

  const active = React.useMemo(
    () => findActiveCode(children, activeValue),
    [children, activeValue],
  );

  const setActiveValue = React.useCallback(
    (next: string) => {
      if (valueProp === undefined) setInternalValue(next);
      onValueChange?.(next);
    },
    [valueProp, onValueChange],
  );

  const setExpanded = React.useCallback(
    (next: boolean) => {
      if (expandedProp === undefined) setInternalExpanded(next);
      onExpandedChange?.(next);
    },
    [expandedProp, onExpandedChange],
  );

  const setWrapped = React.useCallback(
    (next: boolean) => {
      if (wrappedProp === undefined) setInternalWrapped(next);
      onWrappedChange?.(next);
    },
    [wrappedProp, onWrappedChange],
  );

  return (
    <CodeBlockContext.Provider
      value={{
        layout,
        scheme,
        lineNumbers,
        wrapped,
        setWrapped,
        expanded,
        setExpanded,
        collapsedLines,
        expandable,
        activeValue,
        setActiveValue,
        viewportId,
        activeCode: active.code,
        activeLanguage: active.language,
        lines: active.lines,
      }}
    >
      <div
        data-component-item="code-block"
        data-layout={layout}
        data-open={expanded ? "" : undefined}
        data-wrapped={wrapped ? "" : undefined}
        className={cn(
          "flex max-w-full min-w-0 gap-1 rounded-box-8 bg-surface-main-surface-sunken-1 p-1 [print-color-adjust:exact] forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0",
          layout === "inline"
            ? "flex-row items-start *:data-[component-item=code-block-actions]:mt-1"
            : "flex-col print:block print:space-y-1",
          scheme === "dark" && "dark",
          className,
        )}
        style={style}
        {...props}
      >
        {children}
      </div>
    </CodeBlockContext.Provider>
  );
}

function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="code-block-header"
      className={cn(
        "flex h-7 min-w-0 items-center gap-1 *:data-[component-item=badge]:ms-1.5 print:break-after-avoid print:not-has-data-[component-item=code-block-title]:hidden",
        className,
      )}
      {...props}
    />
  );
}

function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="code-block-title"
      dir="auto"
      className={cn(
        "min-w-0 flex-1 truncate text-15-regular text-text-main-weak ltr:pr-1 ltr:pl-1.5 ltr:text-left rtl:pr-1.5 rtl:pl-1 rtl:text-right [&>:is([data-component-item=badge],[data-component-item=spinner])]:me-2.5 [&>:is([data-component-item=badge],[data-component-item=spinner])]:-translate-y-px [&>:is([data-component-item=badge],[data-component-item=spinner],svg)]:align-middle [&>svg]:me-1.5 [&>svg]:inline-block [&>svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function CodeBlockActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="code-block-actions"
      className={cn(
        "ms-auto flex shrink-0 items-center gap-px print:hidden",
        className,
      )}
      {...props}
    />
  );
}

const ghostButtonClass =
  "relative inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 forced-colors:data-active:outline-2 forced-colors:data-active:-outline-offset-2 forced-colors:data-active:outline-[Highlight] forced-colors:data-active:outline-solid forced-colors:data-active:focus-visible:outline-offset-2 forced-colors:data-active:focus-visible:outline-[ButtonText] aria-busy:cursor-not-allowed [&_svg]:size-4 [&_svg]:shrink-0 h-7 py-1 text-text-main-base [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:not-data-active:hover:bg-surface-hover-base data-popup-open:bg-surface-hover-base data-active:bg-surface-special-gray data-active:text-text-main-strong w-7 px-0 shrink-0";

async function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  if (typeof document === "undefined") throw new Error("Clipboard unavailable");
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok =
    typeof document.execCommand === "function" && document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!ok) throw new Error("Clipboard unavailable");
}

function CopyIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className={className}
      {...props}
    >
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
  );
}

function CheckIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className={className}
      {...props}
    >
      <path
        d="M2.44 8.44L5.78 11.78L13.56 4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function WrapIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className={className}
      {...props}
    >
      <path
        d="M2.75 3.75H13.25M2.75 8H11C12.1046 8 13 8.89543 13 10C13 11.1046 12.1046 12 11 12H8.5M2.75 12.25H5.5M9.75 10.5L8.25 12L9.75 13.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function PlusIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className={className}
      {...props}
    >
      <path
        d="M8 4.5V8M8 8V11.5M8 8H4.5M8 8H11.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function MinusIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className={className}
      {...props}
    >
      <path
        d="M4.5 8H11.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function CodeBlockCopy({
  className,
  text,
  onCopy,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"button"> & {
  text?: string;
  onCopy?: (details: { text: string }) => void;
}) {
  const context = useCodeBlockContext();
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <>
      <button
        type="button"
        data-component-item="code-block-copy"
        data-variant="ghost"
        aria-label={ariaLabel ?? "Copy code"}
        className={cn(ghostButtonClass, className)}
        onClick={async () => {
          try {
            const value = text ?? context.activeCode;
            await copyText(value);
            setCopied(true);
            onCopy?.({ text: value });
            if (timer.current) clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), 2000);
          } catch {
            // Ignore clipboard errors.
          }
        }}
        {...props}
      >
        {copied ? (
          <CheckIcon data-component-item="code-block-copy-icon" />
        ) : (
          <CopyIcon data-component-item="code-block-copy-icon" />
        )}
      </button>
      <span className="sr-only select-none" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}

function CodeBlockWrap({
  className,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"button">) {
  const context = useCodeBlockContext();
  return (
    <button
      type="button"
      data-component-item="code-block-wrap"
      data-variant="ghost"
      data-active={context.wrapped ? "" : undefined}
      aria-label={
        ariaLabel ?? (context.wrapped ? "Unwrap lines" : "Wrap lines")
      }
      aria-pressed={context.wrapped}
      className={cn(ghostButtonClass, className)}
      onClick={() => context.setWrapped(!context.wrapped)}
      {...props}
    >
      <WrapIcon data-component-item="code-block-wrap-icon" />
    </button>
  );
}

function CodeBlockAction({
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button"
      data-component-item="code-block-action"
      data-variant="ghost"
      aria-label={label}
      className={cn(ghostButtonClass, className)}
      {...props}
    >
      {children}
    </button>
  );
}

function CodeBlockContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const context = useCodeBlockContext();
  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const [overflow, setOverflow] = React.useState({ x: false, y: false });
  const [scrolling, setScrolling] = React.useState(false);

  React.useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const update = () => {
      setOverflow({
        x: node.scrollWidth > node.clientWidth + 1,
        y: node.scrollHeight > node.clientHeight + 1,
      });
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [children]);

  return (
    <div
      data-component-item="code-block-content"
      className={cn(
        "group/code @container/cb relative flex min-h-0 min-w-0 flex-col rounded-(--corner-box-8-inset) grow print:h-auto! print:max-h-none! print:block",
        context.layout === "inline" && "flex-1 grow-0",
        className,
      )}
      {...props}
    >
      <div
        ref={cardRef}
        data-cb-card=""
        data-component-item="code-block-card"
        dir="ltr"
        className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-(--corner-box-8-inset) bg-surface-main-surface-0 pe-(--hairline) text-left shadow-weak-no-inset contain-[layout_paint] [--cb-bg:var(--surface-main-surface-0)] [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-(--shadow-part-inset) print:block print:overflow-visible print:contain-none forced-colors:border"
      >
        <div
          ref={viewportRef}
          data-component-item="code-block-viewport"
          role="group"
          aria-label="Code"
          dir="ltr"
          id={context.viewportId}
          onScroll={() => {
            setScrolling(true);
            const timer = setTimeout(() => setScrolling(false), 400);
            return () => clearTimeout(timer);
          }}
          style={
            { "--cb-collapsed": context.collapsedLines } as React.CSSProperties
          }
          className={cn(
            "min-h-0 flex-1 scrollbar-none rounded-(--corner-box-8-inset) print:max-h-none print:overflow-visible [&::-webkit-scrollbar]:hidden overflow-y-auto",
            context.expandable &&
              !context.expanded &&
              "max-h-[calc(var(--cb-collapsed)*1.75rem+0.5rem)] overflow-y-hidden",
          )}
        >
          {children}
        </div>
      </div>
      <div
        aria-hidden="true"
        data-component-item="code-block-scrollbar"
        data-orientation="horizontal"
        data-overflow={overflow.x ? "" : undefined}
        data-scrolling={scrolling ? "" : undefined}
        className="group/scrollbar pointer-events-none absolute inset-x-2 bottom-px z-2 flex h-2 cursor-interactive items-center opacity-0 transition-opacity duration-150 motion-reduce:transition-none print:hidden group-hover/code:data-overflow:pointer-events-auto group-hover/code:data-overflow:opacity-100 data-overflow:data-scrolling:opacity-100"
      >
        <div
          data-component-item="code-block-scrollbar-thumb"
          data-orientation="horizontal"
          className="flex h-full cursor-interactive touch-none items-center before:h-0.75 before:w-full before:rounded-full before:bg-icon-main-base before:transition-colors group-hover/scrollbar:before:bg-text-main-base motion-reduce:before:transition-none forced-colors:before:bg-[CanvasText]"
        />
      </div>
      <div
        aria-hidden="true"
        data-component-item="code-block-scrollbar"
        data-orientation="vertical"
        data-overflow={overflow.y ? "" : undefined}
        data-scrolling={scrolling ? "" : undefined}
        className="group/scrollbar-y pointer-events-none absolute inset-y-2 end-px z-2 flex w-2 cursor-interactive flex-col items-center opacity-0 transition-opacity duration-150 motion-reduce:transition-none print:hidden group-hover/code:data-overflow:pointer-events-auto group-hover/code:data-overflow:opacity-100 data-overflow:data-scrolling:opacity-100"
      >
        <div
          data-component-item="code-block-scrollbar-thumb"
          data-orientation="vertical"
          className="flex w-full cursor-interactive touch-none flex-col items-center before:h-full before:w-0.75 before:rounded-full before:bg-icon-main-base before:transition-colors group-hover/scrollbar-y:before:bg-text-main-base motion-reduce:before:transition-none forced-colors:before:bg-[CanvasText]"
        />
      </div>
    </div>
  );
}

const CODE_BASE_STYLE: React.CSSProperties = {
  display: "block",
  boxSizing: "border-box",
  width: "max-content",
  minWidth: "100%",
  font: "inherit",
  fontKerning: "none",
  fontVariantLigatures: "none",
  color: "var(--cb-theme-fg, inherit)",
  WebkitPrintColorAdjust: "exact",
  printColorAdjust: "exact",
};

export type CodeBlockCodeProps = React.ComponentProps<"pre"> & {
  code?: string;
  language?: string;
  highlighted?: unknown;
  lines?: LineMarks;
  notation?: boolean;
  streaming?: boolean;
  themes?: unknown;
};

function applyNotation(code: string, lines: LineMarks | undefined) {
  const result: LineMarks = {
    add: [...(lines?.add ?? [])],
    remove: [...(lines?.remove ?? [])],
    highlight: [...(lines?.highlight ?? [])],
    focus: [...(lines?.focus ?? [])],
  };
  const cleaned = code.split("\n").map((line, index) => {
    const lineNo = index + 1;
    if (
      /\/\/\s*\[!code \+\+\]|#\s*\[!code \+\+\]|--\s*\[!code \+\+\]/.test(line)
    ) {
      result.add!.push(lineNo);
      return line.replace(/\s*(\/\/|#|--)\s*\[!code \+\+\].*$/, "");
    }
    if (/\/\/\s*\[!code --\]|#\s*\[!code --\]|--\s*\[!code --\]/.test(line)) {
      result.remove!.push(lineNo);
      return line.replace(/\s*(\/\/|#|--)\s*\[!code --\].*$/, "");
    }
    if (/\/\/\s*\[!code highlight\]|#\s*\[!code highlight\]/.test(line)) {
      result.highlight!.push(lineNo);
      return line.replace(/\s*(\/\/|#)\s*\[!code highlight\].*$/, "");
    }
    if (/\/\/\s*\[!code focus\]|#\s*\[!code focus\]/.test(line)) {
      result.focus!.push(lineNo);
      return line.replace(/\s*(\/\/|#)\s*\[!code focus\].*$/, "");
    }
    return line;
  });
  return { code: cleaned.join("\n"), lines: result };
}

function CodeBlockCode({
  className,
  code = "",
  language = "text",
  lines,
  notation = false,
  style,
  ...props
}: CodeBlockCodeProps) {
  const context = useCodeBlockContext();
  const normalized = React.useMemo(
    () => (notation ? applyNotation(code, lines) : { code, lines }),
    [code, lines, notation],
  );
  const highlighted = useHighlightedTokens(normalized.code, language);
  const lineList = normalized.code.split("\n");
  const marks = normalized.lines ?? {};
  const add = new Set(marks.add ?? []);
  const remove = new Set(marks.remove ?? []);
  const highlight = new Set(marks.highlight ?? []);
  const focus = new Set(marks.focus ?? []);
  const hasFocus = focus.size > 0;
  const digits = Math.max(1, String(Math.max(1, lineList.length)).length);
  const gutterWidth = `max(1.25rem, ${digits}ch)`;
  const showGutter = context.lineNumbers && !context.wrapped;

  const lineHeight = context.wrapped ? "1.25rem" : "1.75rem";

  return (
    <pre
      data-component-item="code-block-code"
      data-language={language}
      data-gutter={showGutter ? "" : undefined}
      tabIndex={0}
      className={cn(
        "cb-pre m-0 block w-full rounded-(--corner-box-8-inset) py-1 font-mono text-13-mono tab-4 text-text-main-base outline-hidden focus-visible:shadow-focus-ring forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2",
        className,
      )}
      style={
        {
          "--cb-gutter": gutterWidth,
          "--cb-digits": digits,
          "--cb-height": `${lineList.length * 1.75}rem`,
          "--cb-lines": lineList.length,
          position: "relative",
          overflowX: context.wrapped ? "clip" : "auto",
          overflowY: "hidden",
          scrollbarWidth: "none",
          paddingInlineStart: showGutter
            ? `calc(${gutterWidth} + 1.5rem)`
            : undefined,
          scrollPaddingInlineStart: `calc(${gutterWidth} + 1.5rem)`,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      {showGutter ? (
        <span
          aria-hidden="true"
          data-component-item="code-block-gutter"
          className="cb-g pointer-events-none sticky start-0 block h-0 overflow-visible select-none"
        >
          <span
            className="block w-fit"
            style={{
              background: "var(--cb-bg)",
              marginInlineStart: "calc(-1.5rem - var(--cb-gutter))",
            }}
          >
            {lineList.map((_, index) => {
              const lineNo = index + 1;
              const isAdd = add.has(lineNo);
              const isRemove = remove.has(lineNo);
              const isHighlight = highlight.has(lineNo);
              const tint = isRemove
                ? "var(--surface-alert-destructive)"
                : isAdd
                  ? "var(--surface-alert-success)"
                  : isHighlight
                    ? "var(--brand-a2)"
                    : "transparent";
              const edge = isRemove
                ? "var(--icon-alert-destructive)"
                : isAdd
                  ? "var(--icon-alert-success)"
                  : isHighlight
                    ? "var(--brand-a8)"
                    : undefined;
              return (
                <span
                  key={lineNo}
                  style={{
                    boxSizing: "border-box",
                    display: "block",
                    width: `calc(${gutterWidth} + 1.5rem)`,
                    paddingInline: "0.375rem 1.125rem",
                    textAlign: "end",
                    lineHeight,
                    color: isRemove
                      ? "var(--text-alert-destructive)"
                      : isAdd
                        ? "var(--text-alert-success)"
                        : "var(--text-main-weak)",
                    background: tint,
                    boxShadow: edge ? `inset 1px 0 ${edge}` : undefined,
                  }}
                >
                  {isRemove ? "-" : isAdd ? "+" : lineNo}
                </span>
              );
            })}
          </span>
        </span>
      ) : null}
      <code
        data-cb-code=""
        className="cb-code"
        style={{
          ...CODE_BASE_STYLE,
          width: context.wrapped ? "auto" : "max-content",
          minWidth: "100%",
          lineHeight,
          whiteSpace: context.wrapped ? "pre-wrap" : "pre",
          overflowWrap: context.wrapped ? "anywhere" : "normal",
          paddingInline: 0,
          colorScheme: context.scheme === "dark" ? "dark" : undefined,
        }}
      >
        {lineList.map((line, index) => {
          const lineNo = index + 1;
          const isAdd = add.has(lineNo);
          const isRemove = remove.has(lineNo);
          const isHighlight = highlight.has(lineNo);
          const dim = hasFocus && !focus.has(lineNo);
          const tokens = highlighted?.[index];
          const tint = isRemove
            ? "var(--surface-alert-destructive)"
            : isAdd
              ? "var(--surface-alert-success)"
              : isHighlight
                ? "var(--brand-a2)"
                : undefined;
          const edge = isRemove
            ? "var(--icon-alert-destructive)"
            : isAdd
              ? "var(--icon-alert-success)"
              : isHighlight
                ? "var(--brand-a8)"
                : undefined;
          return (
            <span
              key={lineNo}
              className={cn(
                "cb-l block",
                isRemove && "rm",
                isAdd && "add",
                isHighlight && "hl",
              )}
              style={{
                display: "block",
                lineHeight,
                whiteSpace: context.wrapped ? "pre-wrap" : "pre",
                overflowWrap: context.wrapped ? "anywhere" : "normal",
                paddingInline: "0.75rem",
                ...(showGutter
                  ? {
                      marginInlineStart: `calc(-1.5rem - ${gutterWidth})`,
                      paddingInlineStart: `calc(${gutterWidth} + 1.5rem)`,
                    }
                  : {}),
                ...(context.wrapped ? { paddingBlock: "0.25rem" } : {}),
                backgroundColor: tint,
                boxShadow: edge ? `inset 1px 0 ${edge}` : undefined,
                opacity: dim ? 0.4 : undefined,
              }}
            >
              {tokens && tokens.length > 0
                ? tokens.map((token, tokenIndex) => {
                    const light = token.htmlStyle?.color;
                    const dark = token.htmlStyle?.["--shiki-dark"];
                    return (
                      <span
                        key={tokenIndex}
                        style={{
                          color:
                            light && dark
                              ? `light-dark(${light}, ${dark})`
                              : light,
                        }}
                      >
                        {token.content}
                      </span>
                    );
                  })
                : line || " "}
            </span>
          );
        })}
      </code>
    </pre>
  );
}

function CodeBlockTabs({
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div">) {
  const context = useCodeBlockContext();
  return (
    <div
      data-component-item="tabs-scroll-area"
      role="presentation"
      className={cn(
        "relative z-1 ms-0 -mt-1 mb-[-0.28125rem] min-w-0 flex-1 self-stretch overflow-x-auto overscroll-x-none ps-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
      {...props}
    >
      <div
        data-component-item="code-block-tabs"
        role="tablist"
        aria-label={ariaLabel ?? "Language"}
        className="relative isolate flex h-full w-max min-w-full items-center gap-2.5"
        onKeyDown={(event) => {
          const buttons = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>(
              '[data-component-item="code-block-tab"]',
            ),
          );
          const index = buttons.indexOf(
            event.currentTarget.ownerDocument
              .activeElement as HTMLButtonElement,
          );
          if (index < 0) return;
          let next = index;
          if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
          else if (event.key === "ArrowLeft")
            next = (index - 1 + buttons.length) % buttons.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = buttons.length - 1;
          else return;
          event.preventDefault();
          buttons[next]?.focus();
          const value = buttons[next]?.dataset.value;
          if (value) context.setActiveValue(value);
        }}
      >
        {children}
      </div>
    </div>
  );
}

function CodeBlockTab({
  value,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & { value: string }) {
  const context = useCodeBlockContext();
  const active = context.activeValue === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${context.viewportId}-tab-${value}`}
      aria-selected={active}
      data-component-item="code-block-tab"
      data-value={value}
      data-active={active ? "" : undefined}
      tabIndex={active ? 0 : -1}
      className={cn(
        "relative z-1 flex h-9 shrink-0 cursor-interactive touch-manipulation items-center justify-center rounded-4 px-0.5 py-1 text-14-bold whitespace-nowrap text-text-main-weak transition-colors duration-150 motion-reduce:transition-none not-data-active:hover:text-text-main-base data-active:text-text-main-strong after:absolute after:inset-x-0.5 after:bottom-0 after:h-px after:bg-stroke-main-stronger after:opacity-0 focus-visible:shadow-focus-ring data-active:after:opacity-100",
        className,
      )}
      onClick={() => context.setActiveValue(value)}
      {...props}
    >
      <span
        className="px-1 [&>svg]:me-1.5 [&>svg]:mt-0.5 [&>svg]:inline-block [&>svg]:size-4 [&>svg]:align-top"
        data-component-item="tabs-tab-label"
      >
        {children}
      </span>
    </button>
  );
}

function CodeBlockPanel({
  value,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { value: string }) {
  const context = useCodeBlockContext();
  if (context.activeValue !== value) return null;
  return (
    <div
      role="tabpanel"
      data-component-item="code-block-panel"
      aria-labelledby={`${context.viewportId}-tab-${value}`}
      className={cn("min-w-0 outline-hidden print:block!", className)}
      {...props}
    >
      {children}
    </div>
  );
}

function CodeBlockExpandLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="code-block-expand-label"
      className={cn("px-1", className)}
      {...props}
    />
  );
}

function CodeBlockCollapseLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return <span className={cn("px-1", className)} {...props} />;
}

function CodeBlockLineCount() {
  const context = useCodeBlockContext();
  return <>{Math.max(1, context.activeCode.split("\n").length)}</>;
}

function CodeBlockExpand({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const context = useCodeBlockContext();
  const childArray = React.Children.toArray(children);
  const isLabel = (child: React.ReactNode, component: unknown, name: string) =>
    React.isValidElement(child) && isPart(child.type, component, name);
  let expandLabel = childArray.find((child) =>
    isLabel(child, CodeBlockExpandLabel, "CodeBlockExpandLabel"),
  );
  let collapseLabel = childArray.find((child) =>
    isLabel(child, CodeBlockCollapseLabel, "CodeBlockCollapseLabel"),
  );
  if (expandLabel === undefined && collapseLabel === undefined) {
    expandLabel = childArray[0];
    collapseLabel = childArray[1] ?? childArray[0];
  }
  const hasChildren = childArray.length > 0;
  return (
    <button
      type="button"
      data-component-item="code-block-expand"
      aria-controls={context.viewportId}
      aria-expanded={context.expanded}
      className={cn(
        "group/expand relative flex h-7 w-full cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold text-text-main-base outline-hidden select-none focus-visible:shadow-focus-ring print:hidden forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-text-main-weak not-data-disabled:hover:bg-surface-hover-base not-data-disabled:hover:text-text-main-strong not-data-disabled:hover:[&>svg]:text-text-main-base",
        className,
      )}
      onClick={() => context.setExpanded(!context.expanded)}
      {...props}
    >
      {hasChildren ? (
        context.expanded ? (
          (collapseLabel ?? expandLabel)
        ) : (
          (expandLabel ?? collapseLabel)
        )
      ) : (
        <>
          {context.expanded ? (
            <MinusIcon data-component-item="code-block-expand-icon" />
          ) : (
            <PlusIcon data-component-item="code-block-expand-icon" />
          )}
          <CodeBlockExpandLabel>
            {context.expanded ? "Show less" : "Show all"}
            <span className="text-text-main-weak group-hover/expand:text-text-main-base">
              {" "}
              <CodeBlockLineCount /> lines
            </span>
          </CodeBlockExpandLabel>
        </>
      )}
    </button>
  );
}

function CodeBlockLanguageSelect({
  items,
  className,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div"> & {
  items: { value: string; label: string; icon?: React.ReactNode }[];
}) {
  const context = useCodeBlockContext();
  const selected = items.find((item) => item.value === context.activeValue);
  if (!selected) return null;
  return (
    <div
      data-component-item="code-block-language-select"
      className={cn("relative flex shrink-0 items-center", className)}
      {...props}
    >
      <select
        aria-label={ariaLabel ?? "Language"}
        value={context.activeValue}
        onChange={(event) => context.setActiveValue(event.target.value)}
        className={cn(
          ghostButtonClass,
          "cursor-interactive appearance-none px-2",
        )}
      >
        {items.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function CodeBlockScript() {
  return null;
}

const CodeBlockNamespace = Object.assign(CodeBlock, {
  Root: CodeBlock,
})

export {
  CodeBlockNamespace as CodeBlock,
  CodeBlockAction,
  CodeBlockActions,
  CodeBlockCode,
  CodeBlockCollapseLabel,
  CodeBlockContent,
  CodeBlockCopy,
  CodeBlockExpand,
  CodeBlockExpandLabel,
  CodeBlockHeader,
  CodeBlockLanguageSelect,
  CodeBlockLineCount,
  CodeBlockPanel,
  CodeBlockScript,
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTitle,
  CodeBlockWrap,
};
