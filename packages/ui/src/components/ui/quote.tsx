"use client"

import * as React from "react"
import { cn } from "@/lib/cn"

export type QuoteVariant = "rule" | "card" | "plain"

const rootVariantClasses: Record<QuoteVariant, string> = {
  rule: "relative ps-3 before:absolute before:inset-y-0 before:start-0 before:w-0.5 before:rounded-full before:bg-(--alert-stroke-strong,var(--stroke-main-strong)) forced-colors:before:bg-[CanvasText]",
  card: "rounded-box-8 bg-surface-main-surface-sunken-1 p-2.5 forced-colors:border [[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-sunken-2 dark:[[data-component-item=accordion]:not([data-variant=simple])_[data-component-item=accordion-panel-box]_&]:bg-surface-main-surface-0",
  plain: "p-2.5",
}

const quoteTextClass =
  "m-0 min-w-0 wrap-anywhere text-(--alert-ink,var(--text-main-strong)) [quotes:auto] *:m-0 ltr:text-left rtl:text-right [&_:is(p,li,h1,h2,h3,h4,h5,h6,dt,dd,th,td,figcaption,summary)]:[unicode-bidi:var(--_quote-bidi,revert-layer)] [&>*+*]:mt-2 [&[dir=auto]:has(>:not(p))]:[--_quote-bidi:plaintext] [&[dir=auto]:has(>:not(p))]:[direction:inherit] [:is([data-variant=card],[data-variant=plain])>&]:[&:not(:has(>:not(a,abbr,b,bdi,bdo,br,cite,code,data,del,dfn,em,i,img,ins,kbd,label,mark,math,output,picture,q,ruby,s,samp,small,span,strong,sub,sup,svg,time,u,var,wbr)))]:before:content-[open-quote] [:is([data-variant=card],[data-variant=plain])>&]:[&:not(:has(>:not(a,abbr,b,bdi,bdo,br,cite,code,data,del,dfn,em,i,img,ins,kbd,label,mark,math,output,picture,q,ruby,s,samp,small,span,strong,sub,sup,svg,time,u,var,wbr)))]:after:content-[close-quote] [:is([data-variant=card],[data-variant=plain])>&]:[&:not(:has(>:not(p)))>p:first-of-type]:before:content-[open-quote] [:is([data-variant=card],[data-variant=plain])>&]:[&:not(:has(>:not(p)))>p:last-of-type]:after:content-[close-quote]"

const quoteAttributionClass =
  "min-w-0 wrap-anywhere text-(--alert-ink,var(--text-main-base)) ltr:text-left rtl:text-right [&>:is(img,svg,[data-component-item=avatar])]:me-2.5 [&>:is(img,svg,[data-component-item=avatar])]:inline-flex [&>:is(img,svg,[data-component-item=avatar])]:align-top"

export interface QuoteRootProps
  extends React.ComponentProps<"figure"> {
  variant?: QuoteVariant
  /** A BCP 47 tag. Picks the quotation marks that "card" and "plain" add. */
  lang?: string
}

function Quote({
  variant = "rule",
  lang,
  className,
  children,
  ...props
}: QuoteRootProps) {
  return (
    <figure
      data-component-item="quote"
      data-variant={variant}
      lang={lang}
      className={cn(
        "m-0 flex min-w-0 flex-col gap-2 [print-color-adjust:exact] not-in-[.folium]:text-15-regular print:break-inside-avoid",
        rootVariantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </figure>
  )
}

export interface QuoteTextProps
  extends React.ComponentProps<"blockquote"> {
  cite?: string
}

function QuoteText({ className, children, ...props }: QuoteTextProps) {
  return (
    <blockquote
      data-component-item="quote-text"
      dir="auto"
      className={cn(quoteTextClass, className)}
      {...props}
    >
      {children}
    </blockquote>
  )
}

function QuoteAttribution({
  className,
  children,
  ...props
}: React.ComponentProps<"figcaption">) {
  return (
    <figcaption
      data-component-item="quote-attribution"
      dir="auto"
      className={cn(quoteAttributionClass, className)}
      {...props}
    >
      {children}
    </figcaption>
  )
}

function QuoteMark({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="quote-mark"
      aria-hidden="true"
      className={cn(
        "flex shrink-0 text-icon-main-weak [&_svg]:size-5 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

const QuoteNamespace = Object.assign(Quote, {
  Root: Quote,
  Attribution: QuoteAttribution,
  Mark: QuoteMark,
  Text: QuoteText,
})

export { QuoteNamespace as Quote, QuoteAttribution, QuoteMark, QuoteText }
