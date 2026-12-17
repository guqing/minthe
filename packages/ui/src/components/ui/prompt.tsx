"use client";

import * as React from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "@/lib/cn";
import { ButtonGroup } from "@/components/ui/button-group";

export type PromptProvider = "claude" | "chatgpt" | "cursor";

type PromptContextValue = {
  value: string;
  collapsedLines: number;
  expanded: boolean;
  toggleExpanded: () => void;
  bodyId: string;
  clamped: boolean;
  overflowing: boolean;
  setOverflowing: (value: boolean) => void;
  copy: (source: string) => Promise<boolean>;
  onOpen?: (details: {
    provider: PromptProvider;
    href: string | null;
    prefilled: boolean;
  }) => void;
  copied: boolean;
};

const PromptContext = React.createContext<PromptContextValue | null>(null);

function usePromptContext() {
  const context = React.useContext(PromptContext);
  if (!context) {
    throw new Error("Prompt parts must be used within <Prompt>.");
  }
  return context;
}

const INVISIBLE_PROMPT_CHARS =
  /[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff\u{e0000}-\u{e007f}]/gu;

export function countLines(text: string) {
  const normalized = text.replace(/\r\n?/g, "\n");
  if (!normalized) return 0;
  return normalized.split("\n").length;
}

function normalizePromptText(text: string) {
  const lines = text
    .replace(/\r\n?/g, "\n")
    .replace(INVISIBLE_PROMPT_CHARS, "")
    .split("\n");
  while (lines.length > 0 && lines[0].trim() === "") lines.shift();
  while (lines.length > 0 && lines[lines.length - 1].trim() === "") lines.pop();
  return lines.join("\n");
}

export function promptLink(provider: PromptProvider, text: string) {
  const clean = normalizePromptText(text);
  const encoded = encodeURIComponent(clean);
  if (provider === "cursor") {
    const blocked =
      /(^|[^\w])\.env\b/i.test(clean) ||
      /dump[^\n]{0,80}token/i.test(clean) ||
      /leak[^\n]{0,80}secret/i.test(clean) ||
      INVISIBLE_PROMPT_CHARS.test(text);
    INVISIBLE_PROMPT_CHARS.lastIndex = 0;
    if (blocked) {
      return { fits: false as const, href: null, reason: "blocked" as const };
    }
    if (encoded.length > 10000) {
      return { fits: false as const, href: null, reason: "length" as const };
    }
    return {
      fits: true as const,
      href: `https://cursor.com/link/prompt?text=${encoded}`,
    };
  }
  if (provider === "claude") {
    if (encoded.length > 16000) {
      return {
        fits: false as const,
        href: "https://claude.ai/new",
        reason: "length" as const,
      };
    }
    return {
      fits: true as const,
      href: `https://claude.ai/new?q=${encoded}`,
    };
  }
  if (encoded.length > 32000) {
    return {
      fits: false as const,
      href: "https://chatgpt.com/",
      reason: "length" as const,
    };
  }
  return {
    fits: true as const,
    href: `https://chatgpt.com/?prompt=${encoded}`,
  };
}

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

export interface PromptRootProps extends Omit<
  React.ComponentProps<"div">,
  "onCopy"
> {
  value: string;
  collapsedLines?: number;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  onCopy?: (details: { text: string; source: string }) => void;
  onOpen?: (details: {
    provider: PromptProvider;
    href: string | null;
    prefilled: boolean;
  }) => void;
}

function Prompt({
  value,
  collapsedLines = 4,
  expanded: expandedProp,
  defaultExpanded = false,
  onExpandedChange,
  onCopy,
  onOpen,
  className,
  style,
  children,
  ...props
}: PromptRootProps) {
  const [internalExpanded, setInternalExpanded] =
    React.useState(defaultExpanded);
  const expanded = expandedProp ?? internalExpanded;
  const [overflowing, setOverflowing] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const copiedTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const bodyId = React.useId();

  React.useEffect(() => {
    return () => {
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
    };
  }, []);

  const lineCount = countLines(value);
  const clamped = lineCount > collapsedLines + 1;

  const toggleExpanded = React.useCallback(() => {
    const next = !expanded;
    if (expandedProp === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  }, [expanded, expandedProp, onExpandedChange]);

  const copy = React.useCallback(
    async (source: string) => {
      try {
        await copyText(normalizePromptText(value));
        setCopied(true);
        if (copiedTimer.current) clearTimeout(copiedTimer.current);
        copiedTimer.current = setTimeout(() => setCopied(false), 2000);
        onCopy?.({ text: value, source });
        return true;
      } catch {
        return false;
      }
    },
    [value, onCopy],
  );

  return (
    <PromptContext.Provider
      value={{
        value,
        collapsedLines,
        expanded,
        toggleExpanded,
        bodyId,
        clamped,
        overflowing,
        setOverflowing,
        copy,
        onOpen,
        copied,
      }}
    >
      <div
        data-component-item="prompt"
        data-open={expanded ? "" : undefined}
        data-clamped={clamped ? "" : undefined}
        data-overflowing={overflowing ? "" : undefined}
        className={cn(
          "group/prompt flex min-w-0 flex-col gap-1 rounded-box-8 bg-surface-main-surface-sunken-1 p-1 [print-color-adjust:exact] forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0",
          className,
        )}
        style={
          {
            "--prompt-collapsed-lines": collapsedLines,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {children}
        <span className="sr-only select-none" aria-live="polite">
          {copied ? "Copied" : ""}
        </span>
      </div>
    </PromptContext.Provider>
  );
}

function PromptHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="prompt-header"
      className={cn(
        "flex min-w-0 flex-wrap items-start gap-1 print:break-after-avoid",
        className,
      )}
      {...props}
    />
  );
}

function PromptTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="prompt-title"
      dir="auto"
      className={cn(
        "min-w-[min(100%,10rem)] flex-1 py-1.5 text-text-main-base not-in-[.folium]:text-15-regular in-[.not-folium]:text-15-regular ltr:pl-2.5 ltr:text-left rtl:pr-2.5 rtl:text-right [:where([class~='group/prompt']):has([data-component-item=prompt-body])_&]:text-text-main-weak",
        className,
      )}
      {...props}
    />
  );
}

function PromptActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="prompt-actions"
      className={cn("ms-auto flex shrink-0 p-1 print:hidden", className)}
      {...props}
    />
  );
}

const promptButtonBase =
  "relative inline-flex cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold whitespace-nowrap select-none [print-color-adjust:exact] forced-colors:border forced-colors:[&_:where(svg)]:text-current focus-visible:shadow-weak-focus focus-visible:outline-hidden [a]:cursor-pointer data-disabled:cursor-not-allowed not-aria-busy:data-disabled:opacity-50 forced-colors:data-active:outline-2 forced-colors:data-active:-outline-offset-2 forced-colors:data-active:outline-[Highlight] forced-colors:data-active:outline-solid forced-colors:data-active:focus-visible:outline-offset-2 forced-colors:data-active:focus-visible:outline-[ButtonText] aria-busy:cursor-not-allowed [&_svg]:size-4 [&_svg]:shrink-0 h-7 py-1 text-text-main-base [&_:where(svg)]:text-icon-main-base";

function PromptGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <ButtonGroup
      data-component-item="button-group"
      className={className}
      {...props}
    />
  );
}

function PromptCopyLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="prompt-copy-label"
      className={className}
      {...props}
    />
  );
}

function PromptCopied({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="prompt-copied"
      className={className}
      {...props}
    />
  );
}

function PromptCopyIcon({ children }: React.ComponentProps<"span">) {
  return <>{children}</>;
}

function PromptCopiedIcon({ children }: React.ComponentProps<"span">) {
  return <>{children}</>;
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

function isElementOfType(
  child: React.ReactNode,
  type: React.ComponentType<any>,
): child is React.ReactElement {
  if (!React.isValidElement(child)) return false;
  if (child.type === type) return true;
  const expected = partName(type);
  return expected !== "" && partName(child.type) === expected;
}

function PromptCopy({
  className,
  children,
  text,
  onCopy,
  ...props
}: React.ComponentProps<"button"> & {
  text?: string;
  onCopy?: (details: { text: string }) => void;
}) {
  const context = usePromptContext();
  const childArray = React.Children.toArray(children);
  const copyIcon = childArray.find((c) => isElementOfType(c, PromptCopyIcon));
  const copiedIcon = childArray.find((c) =>
    isElementOfType(c, PromptCopiedIcon),
  );
  const copyLabel = childArray.find((c) => isElementOfType(c, PromptCopyLabel));
  const copiedLabel = childArray.find((c) => isElementOfType(c, PromptCopied));

  return (
    <>
      <button
        type="button"
        data-component-item="prompt-copy"
        data-variant="tertiary"
        className={cn(
          promptButtonBase,
          "px-2 bg-surface-special-gray text-text-main-strong [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:hover:bg-hover-base-surface-special-gray data-active:bg-hover-base-surface-special-gray data-popup-open:bg-hover-base-surface-special-gray",
          className,
        )}
        onClick={() => {
          void context.copy("copy").then((ok) => {
            if (ok) onCopy?.({ text: text ?? context.value });
          });
        }}
        {...props}
      >
        {context.copied ? (copiedIcon ?? copyIcon) : copyIcon}
        <span className="px-1" data-component-item="button-label">
          {context.copied ? (copiedLabel ?? copyLabel) : copyLabel}
        </span>
      </button>
    </>
  );
}

function PromptMenuLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="prompt-menu-label"
      className={cn("sr-only select-none", className)}
      {...props}
    />
  );
}

function PromptMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Trigger>) {
  return (
    <MenuPrimitive.Trigger
      data-component-item="prompt-menu-trigger"
      data-variant="tertiary"
      className={cn(
        promptButtonBase,
        "w-7 px-0 bg-surface-special-gray text-text-main-strong [&_:where(svg)]:text-icon-main-base not-data-disabled:not-aria-busy:hover:bg-hover-base-surface-special-gray data-popup-open:bg-hover-base-surface-special-gray data-active:bg-hover-base-surface-special-gray",
        className,
      )}
      {...props}
    >
      <span className="px-1" data-component-item="button-label">
        {children}
      </span>
    </MenuPrimitive.Trigger>
  );
}

function PromptMenu({
  children,
  side = "bottom",
  align = "end",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Root> & {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
}) {
  const childArray = React.Children.toArray(children as React.ReactNode);
  const trigger = childArray.find((child) =>
    isElementOfType(child, PromptMenuTrigger),
  );
  const items = childArray.filter(
    (child) => !isElementOfType(child, PromptMenuTrigger),
  );
  return (
    <MenuPrimitive.Root {...props}>
      {trigger}
      <MenuPrimitive.Portal>
        <MenuPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          className="isolate z-50 outline-hidden"
        >
          <MenuPrimitive.Popup
            data-component-item="prompt-popup"
            className="flex max-h-[max(3.25rem,calc(round(down,var(--available-height)-1.25rem,2rem)+1.25rem))] scrollbar-none min-w-46 flex-col overflow-y-auto overscroll-contain rounded-box-6 bg-surface-main-surface-2 p-0.5 shadow-base outline-hidden [&::-webkit-scrollbar]:hidden forced-colors:border"
          >
            {items}
          </MenuPrimitive.Popup>
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>
  );
}

const promptMenuItemClass =
  "group/item flex cursor-pointer touch-manipulation gap-2 rounded-[calc(var(--corner-box-6)-2px)] p-1.5 text-14-regular wrap-anywhere outline-hidden select-none forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 items-start [&>svg]:my-[calc((1lh-1rem)/2)] [&>svg]:size-4 [&>svg]:shrink-0 text-text-main-base not-data-disabled:data-highlighted:bg-surface-hover-base not-data-disabled:data-highlighted:text-text-main-strong [&>svg]:text-icon-main-base not-data-disabled:data-highlighted:[&>svg]:text-text-main-strong data-disabled:cursor-not-allowed data-disabled:opacity-50";

function PromptOpenIn({
  provider,
  className,
  children,
  onClick,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & {
  provider: PromptProvider;
}) {
  const context = usePromptContext();
  const link = promptLink(provider, context.value);
  const href = link.href ?? undefined;

  const handleClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!link.fits) {
      event.preventDefault();
      await context.copy(provider);
    }
    context.onOpen?.({
      provider,
      href: link.href,
      prefilled: link.fits,
    });
  };

  return (
    <MenuPrimitive.LinkItem
      data-component-item="prompt-open-in"
      data-provider={provider}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(promptMenuItemClass, className)}
      onClick={handleClick}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className="-ms-2 w-6.5 min-w-0 shrink-1000 max-sm:hidden"
      />
    </MenuPrimitive.LinkItem>
  );
}

function PromptMenuLabelSpan(
  props: React.ComponentProps<typeof PromptMenuLabel>,
) {
  return <PromptMenuLabel {...props} />;
}
void PromptMenuLabelSpan;

function PromptBody({ className, ...props }: React.ComponentProps<"div">) {
  const context = usePromptContext();
  const textRef = React.useRef<HTMLDivElement | null>(null);

  React.useLayoutEffect(() => {
    const node = textRef.current;
    if (!node) return;
    const update = () => {
      if (!context.clamped && context.expanded) {
        context.setOverflowing(false);
        return;
      }
      const overflowing = node.scrollHeight > node.clientHeight + 1;
      context.setOverflowing(overflowing);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [
    context.value,
    context.clamped,
    context.expanded,
    context.collapsedLines,
    context,
  ]);

  return (
    <div
      data-component-item="prompt-body"
      id={context.bodyId}
      className={cn(
        "min-w-0 rounded-box-6 bg-surface-main-surface-0 p-2.5 shadow-weak [print-color-adjust:exact] forced-colors:border",
        className,
      )}
      {...props}
    >
      <div
        ref={textRef}
        data-component-item="prompt-text"
        dir="auto"
        style={
          context.clamped && !context.expanded
            ? {
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: context.collapsedLines,
                overflow: "hidden",
              }
            : undefined
        }
        className="wrap-anywhere whitespace-pre-wrap text-text-main-base [unicode-bidi:plaintext] not-in-[.folium]:text-15-regular in-[.not-folium]:text-15-regular print:[display:block]! print:[-webkit-line-clamp:unset]! print:overflow-visible"
      >
        {context.value}
      </div>
    </div>
  );
}

function PromptExpandIcon({ children }: React.ComponentProps<"span">) {
  return <>{children}</>;
}

function PromptCollapseIcon({ children }: React.ComponentProps<"span">) {
  return <>{children}</>;
}

function PromptExpandLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="prompt-expand-label"
      className={cn("px-1", className)}
      {...props}
    />
  );
}

function PromptExpandDetail({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  const context = usePromptContext();
  if (!context.clamped) return null;
  return (
    <span
      className={cn(
        "text-text-main-weak group-hover/expand:text-text-main-base",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

function PromptLineCount() {
  const context = usePromptContext();
  return <>{countLines(context.value)}</>;
}

function PromptCollapseLabel({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return <span className={cn("px-1", className)} {...props} />;
}

function PromptExpand({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const context = usePromptContext();
  const childArray = React.Children.toArray(children);
  const expandIcon = childArray.find((c) =>
    isElementOfType(c, PromptExpandIcon),
  );
  const collapseIcon = childArray.find((c) =>
    isElementOfType(c, PromptCollapseIcon),
  );
  const expandLabel = childArray.find((c) =>
    isElementOfType(c, PromptExpandLabel),
  );
  const collapseLabel = childArray.find((c) =>
    isElementOfType(c, PromptCollapseLabel),
  );

  return (
    <div
      data-component-item="prompt-expand-row"
      className="relative flex not-group-data-clamped/prompt:not-group-data-overflowing/prompt:hidden print:hidden"
    >
      <button
        type="button"
        data-component-item="prompt-expand"
        aria-expanded={context.expanded}
        aria-controls={context.bodyId}
        className={cn(
          "group/expand flex h-7 w-full cursor-interactive touch-manipulation items-center justify-center gap-0.5 rounded-6 text-14-bold text-text-main-base outline-hidden select-none after:absolute after:-inset-1 focus-visible:shadow-focus-ring forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-text-main-weak not-data-disabled:hover:bg-surface-hover-base not-data-disabled:hover:text-text-main-strong not-data-disabled:hover:[&>svg]:text-text-main-base",
          className,
        )}
        onClick={context.toggleExpanded}
        {...props}
      >
        {context.expanded ? (collapseIcon ?? expandIcon) : expandIcon}
        {context.expanded ? collapseLabel : expandLabel}
      </button>
    </div>
  );
}

const PromptNamespace = Object.assign(Prompt, {
  Root: Prompt,
  Actions: PromptActions,
  Body: PromptBody,
  CollapseIcon: PromptCollapseIcon,
  CollapseLabel: PromptCollapseLabel,
  Copied: PromptCopied,
  CopiedIcon: PromptCopiedIcon,
  Copy: PromptCopy,
  CopyIcon: PromptCopyIcon,
  CopyLabel: PromptCopyLabel,
  Expand: PromptExpand,
  ExpandDetail: PromptExpandDetail,
  ExpandIcon: PromptExpandIcon,
  ExpandLabel: PromptExpandLabel,
  Group: PromptGroup,
  Header: PromptHeader,
  LineCount: PromptLineCount,
  Menu: PromptMenu,
  MenuLabel: PromptMenuLabel,
  MenuTrigger: PromptMenuTrigger,
  OpenIn: PromptOpenIn,
  Title: PromptTitle,
})

export {
  PromptNamespace as Prompt,
  PromptActions,
  PromptBody,
  PromptCollapseIcon,
  PromptCollapseLabel,
  PromptCopied,
  PromptCopiedIcon,
  PromptCopy,
  PromptCopyIcon,
  PromptCopyLabel,
  PromptExpand,
  PromptExpandDetail,
  PromptExpandIcon,
  PromptExpandLabel,
  PromptGroup,
  PromptHeader,
  PromptLineCount,
  PromptMenu,
  PromptMenuLabel,
  PromptMenuTrigger,
  PromptOpenIn,
  PromptTitle,
};
