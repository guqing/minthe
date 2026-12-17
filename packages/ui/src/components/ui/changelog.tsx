import * as React from "react"
import { cn } from "@/lib/cn"

const changelogStyles = `
.mentha-changelog-root {
  container: changelog / inline-size;
}
.mentha-changelog-root .mentha-changelog-marker [data-component-item="badge"] {
  font-variant-numeric: tabular-nums;
}
.mentha-changelog-root .mentha-changelog-month {
  position: relative;
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding-top: calc(var(--spacing) * 14);
}
.mentha-changelog-root .mentha-changelog-month:not(:has(> [data-component-item="changelog-entry"]:not([hidden]))) {
  display: none;
}
.mentha-changelog-root .mentha-changelog-month:has(> [data-component-item="changelog-marker"]) {
  padding-inline-start: calc(var(--spacing) * 9);
}
.mentha-changelog-root .mentha-changelog-month > [data-component-item="changelog-entry"]:nth-child(1 of [data-component-item="changelog-entry"]:not([hidden])) {
  margin-top: calc(var(--spacing) * -14);
}
.mentha-changelog-root .mentha-changelog-month > [data-component-item="changelog-entry"]:nth-last-child(1 of [data-component-item="changelog-entry"]:not([hidden])) {
  order: 2;
}
.mentha-changelog-root .mentha-changelog-entry {
  position: relative;
  display: grid;
  min-width: 0;
  scroll-margin-top: var(--changelog-sticky-top, var(--header-height, 0px));
  align-content: flex-start;
  column-gap: calc(var(--spacing) * 5);
  row-gap: calc(var(--spacing) * 1.5);
  padding-block: calc(var(--spacing) * 4);
  grid-template-rows: auto 1fr;
  grid-template-columns: 11.25rem minmax(0, 1fr);
}
.mentha-changelog-root .mentha-changelog-entry::before {
  content: "";
  pointer-events: none;
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  width: 1px;
  background-color: var(--stroke-main-weak);
}
.mentha-changelog-root .mentha-changelog-entry[hidden]:not([hidden="until-found"]) {
  display: none;
}
.mentha-changelog-root .mentha-changelog-entry:nth-child(1 of [data-component-item="changelog-entry"]:not([hidden]))::before {
  top: 1.96875rem;
}
.mentha-changelog-root .mentha-changelog-entry:nth-last-child(1 of [data-component-item="changelog-entry"]:not([hidden])) {
  overflow-y: clip;
}
.mentha-changelog-root .mentha-changelog-entry:nth-last-child(1 of [data-component-item="changelog-entry"]:not([hidden]))::before {
  display: none;
}
.mentha-changelog-root .mentha-changelog-date {
  position: sticky;
  top: calc(var(--changelog-sticky-top, var(--header-height, 0px)) + 1rem);
  display: block;
  min-width: 0;
  overflow-wrap: break-word;
  color: var(--text-main-weak);
  unicode-bidi: plaintext;
  grid-row: 1 / span 2;
  grid-column-start: 1;
  align-self: flex-start;
  padding-inline-start: calc(var(--spacing) * 5);
}
.mentha-changelog-root .mentha-changelog-date::after {
  content: "";
  pointer-events: none;
  position: absolute;
  top: 0.53125rem;
  inset-inline-start: calc(var(--spacing) * -0.75);
  width: calc(var(--spacing) * 1.75);
  height: calc(var(--spacing) * 1.75);
  border-radius: 9999px;
  background-color: var(--icon-main-weaker);
  transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke;
  transition-duration: 0.15s;
  transition-timing-function: var(--ease-out, cubic-bezier(0, 0, 0.2, 1));
}
.mentha-changelog-root [data-component-item="changelog-entry"]:target > .mentha-changelog-date::after,
.mentha-changelog-root [data-component-item="changelog-entry"]:hover > .mentha-changelog-date::after {
  background-color: var(--icon-main-base);
}
.mentha-changelog-root [data-component-item="changelog-entry"]:nth-last-child(1 of [data-component-item="changelog-entry"]:not([hidden])):not(:nth-child(1 of [data-component-item="changelog-entry"]:not([hidden]))) > .mentha-changelog-date::before {
  content: "";
  pointer-events: none;
  position: absolute;
  inset-inline-start: 0;
  bottom: calc(100% - 0.53125rem);
  width: 1px;
  height: 200vh;
  background-color: var(--stroke-main-weak);
}
.mentha-changelog-root .mentha-changelog-body {
  min-width: 0;
  overflow-wrap: break-word;
  color: var(--text-main-base);
  grid-row-start: 2;
  grid-column-start: 2;
}
.mentha-changelog-root .mentha-changelog-body > :first-child {
  margin-block-start: 0;
}
.mentha-changelog-root .mentha-changelog-body > :last-child {
  margin-block-end: 0;
}
.mentha-changelog-root .mentha-changelog-body > :last-child:not(:first-child) {
  margin-block-end: 1.5rem;
}
.mentha-changelog-root .mentha-changelog-header {
  display: flex;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  column-gap: calc(var(--spacing) * 2);
  row-gap: var(--spacing);
  grid-row-start: 1;
  grid-column-start: 2;
}
.mentha-changelog-root .mentha-changelog-title {
  min-width: 0;
  font-weight: 500;
  overflow-wrap: break-word;
  color: var(--text-main-strong);
}
.mentha-changelog-root .mentha-changelog-title > :is(h1, h2, h3, h4, h5, h6, p) {
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  margin: 0;
}
.mentha-changelog-root .mentha-changelog-title a {
  border-radius: var(--corner-2);
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  color: inherit;
  border-width: 0;
  outline: none;
  padding-bottom: 0;
  text-decoration: none;
  transition: color 0.15s ease-out;
}
.mentha-changelog-root .mentha-changelog-title a:focus-visible {
  box-shadow: var(--shadow-part-focus-ring), var(--shadow-part-select-ring);
}
.mentha-changelog-root .mentha-changelog-title a:hover {
  color: color-mix(in srgb, rgb(from var(--surface-hover-inverse) r g b / 1) 32%, var(--text-main-strong));
}
.mentha-changelog-root .mentha-changelog-tags {
  display: flex;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(var(--spacing) * 2);
  margin-inline-start: auto;
}
.mentha-changelog-root .mentha-changelog-version {
  min-width: 0;
  overflow-wrap: break-word;
  color: var(--text-main-weak);
  unicode-bidi: plaintext;
}
@container changelog not (min-width: 36rem) {
  .mentha-changelog-root .mentha-changelog-month {
    padding-top: 0;
  }
  .mentha-changelog-root .mentha-changelog-month:has(> [data-component-item="changelog-marker"]) {
    padding-inline-start: 0;
  }
  .mentha-changelog-root .mentha-changelog-month > [data-component-item="changelog-entry"]:nth-child(1 of [data-component-item="changelog-entry"]:not([hidden])) {
    margin-top: 0;
  }
  .mentha-changelog-root .mentha-changelog-entry {
    grid-template-rows: none;
    grid-template-columns: minmax(0, 1fr);
    padding-inline-start: calc(var(--spacing) * 5);
  }
  .mentha-changelog-root .mentha-changelog-date {
    grid-row: 1 / span 1;
    padding-inline-start: 0;
    position: relative;
    top: auto;
  }
  .mentha-changelog-root .mentha-changelog-date::after {
    inset-inline-start: calc(0.5px - 1.46875rem);
  }
  .mentha-changelog-root [data-component-item="changelog-entry"]:nth-last-child(1 of [data-component-item="changelog-entry"]:not([hidden])):not(:nth-child(1 of [data-component-item="changelog-entry"]:not([hidden]))) > .mentha-changelog-date::before {
    inset-inline-start: calc(var(--spacing) * -5);
  }
  .mentha-changelog-root .mentha-changelog-body {
    grid-row-start: 3;
    grid-column-start: 1;
  }
  .mentha-changelog-root .mentha-changelog-header {
    grid-row-start: 2;
    grid-column-start: 1;
  }
  .mentha-changelog-root .mentha-changelog-tags {
    flex-basis: 100%;
    margin-inline-start: 0;
  }
  .mentha-changelog-root .mentha-changelog-marker {
    display: none;
  }
  .mentha-changelog-root .mentha-changelog-month-title {
    padding-top: 0;
  }
}
@media print {
  .mentha-changelog-root .mentha-changelog-date {
    position: relative;
    top: auto;
  }
  .mentha-changelog-root .mentha-changelog-entry:nth-last-child(1 of [data-component-item="changelog-entry"]:not([hidden])) {
    order: 0;
  }
  .mentha-changelog-root .mentha-changelog-marker {
    position: relative;
    bottom: auto;
    order: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .mentha-changelog-root .mentha-changelog-date::after,
  .mentha-changelog-root .mentha-changelog-title a {
    transition-property: none;
  }
}
@media (forced-colors: active) {
  .mentha-changelog-root .mentha-changelog-entry::before,
  .mentha-changelog-root .mentha-changelog-date::after,
  .mentha-changelog-root [data-component-item="changelog-entry"]:nth-last-child(1 of [data-component-item="changelog-entry"]:not([hidden])):not(:nth-child(1 of [data-component-item="changelog-entry"]:not([hidden]))) > .mentha-changelog-date::before {
    background-color: canvastext;
  }
}
`

function Changelog({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="changelog"
      data-component-item="changelog"
      data-component="changelog"
      className={cn(
        "@container/changelog mentha-changelog-root flex min-w-0 flex-col text-15-regular text-text-main-base [print-color-adjust:exact]",
        className
      )}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: changelogStyles }} />
      {children}
    </div>
  )
}

function ChangelogMonth({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="changelog-month"
      data-component-item="changelog-month"
      className={cn(
        "mentha-changelog-month relative flex min-w-0 flex-col pt-14 not-has-[>[data-component-item=changelog-entry]:not([hidden])]:hidden has-[>[data-component-item=changelog-marker]]:ps-9 @max-[36rem]/changelog:pt-0 @max-[36rem]/changelog:has-[>[data-component-item=changelog-marker]]:ps-0 [&>[data-component-item=changelog-entry]:nth-child(1_of_[data-component-item=changelog-entry]:not([hidden]))]:-mt-14 @max-[36rem]/changelog:[&>[data-component-item=changelog-entry]:nth-child(1_of_[data-component-item=changelog-entry]:not([hidden]))]:mt-0 [&>[data-component-item=changelog-entry]:nth-last-child(1_of_[data-component-item=changelog-entry]:not([hidden]))]:order-2 print:[&>[data-component-item=changelog-entry]:nth-last-child(1_of_[data-component-item=changelog-entry]:not([hidden]))]:order-0",
        className
      )}
      {...props}
    />
  )
}

function ChangelogMonthTitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="changelog-month-title"
      data-component-item="changelog-month-title"
      className={cn(
        "mentha-changelog-month-title sr-only select-none [&>:is(h1,h2,h3,h4,h5,h6,p)]:m-0",
        className
      )}
      {...props}
    />
  )
}

function ChangelogMarker({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="changelog-marker"
      data-component-item="changelog-marker"
      className={cn(
        "mentha-changelog-marker sticky bottom-[calc(100%-var(--changelog-sticky-top,var(--header-height,0px))-2.5rem)] z-1 order-3 -ms-4 -mt-10 mb-4 flex h-6 w-0 items-center justify-end self-start @max-[36rem]/changelog:hidden print:relative print:bottom-auto print:order-0",
        className
      )}
      {...props}
    />
  )
}

function ChangelogEntry({ className, ...props }: React.ComponentProps<"article">) {
  return (
    <article
      data-slot="changelog-entry"
      data-component-item="changelog-entry"
      className={cn("mentha-changelog-entry", className)}
      {...props}
    />
  )
}

function ChangelogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="changelog-header"
      data-component-item="changelog-header"
      className={cn("mentha-changelog-header", className)}
      {...props}
    />
  )
}

function ChangelogTitle({
  className,
  dir,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="changelog-title"
      data-component-item="changelog-title"
      dir={dir ?? "auto"}
      className={cn("mentha-changelog-title", className)}
      {...props}
    />
  )
}

function ChangelogVersion({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="changelog-version"
      data-component-item="changelog-version"
      className={cn("mentha-changelog-version", className)}
      {...props}
    />
  )
}

function ChangelogTags({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="changelog-tags"
      data-component-item="changelog-tags"
      className={cn("mentha-changelog-tags", className)}
      {...props}
    />
  )
}

function ChangelogDate({
  className,
  dateTime,
  children,
  ...props
}: React.ComponentProps<"span"> & { dateTime?: string }) {
  const shared = {
    "data-slot": "changelog-date",
    "data-component-item": "changelog-date",
    className: cn("mentha-changelog-date", className),
    ...props,
  } as Record<string, unknown>
  if (dateTime !== undefined) {
    return (
      <time dateTime={dateTime} {...(shared as React.ComponentProps<"time">)}>
        {children}
      </time>
    )
  }
  return <span {...(shared as React.ComponentProps<"span">)}>{children}</span>
}

function ChangelogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="changelog-body"
      data-component-item="changelog-body"
      data-folium-flow=""
      className={cn("mentha-changelog-body", className)}
      {...props}
    />
  )
}

const ChangelogContent = ChangelogBody

const ChangelogNamespace = Object.assign(Changelog, {
  Root: Changelog,
  Body: ChangelogBody,
  Date: ChangelogDate,
  Entry: ChangelogEntry,
  Header: ChangelogHeader,
  Marker: ChangelogMarker,
  Month: ChangelogMonth,
  MonthTitle: ChangelogMonthTitle,
  Tags: ChangelogTags,
  Title: ChangelogTitle,
  Version: ChangelogVersion,
})

export {
  ChangelogNamespace as Changelog,
  ChangelogBody,
  ChangelogContent,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogMarker,
  ChangelogMonth,
  ChangelogMonthTitle,
  ChangelogTags,
  ChangelogTitle,
  ChangelogVersion,
}
