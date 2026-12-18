"use client"

import { useEffect, useMemo, useState } from "react"
import { cn } from "@minthe/ui/cn"
import {
  Popover,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTrigger,
} from "@minthe/ui/popover"
import type { TocItem } from "@/utils/component-doc-sections"

function useActiveHeading(items: TocItem[]) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "")
  const key = items.map((item) => item.id).join(",")

  useEffect(() => {
    if (!items.length) return
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element))
    if (!elements.length) return

    const visible = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.boundingClientRect.top)
          } else {
            visible.delete(entry.target.id)
          }
        }
        if (visible.size > 0) {
          const top = [...visible.entries()].sort((a, b) => a[1] - b[1])[0]
          if (top) setActiveId(top[0])
        }
      },
      { rootMargin: "-56px 0px -66% 0px", threshold: 0 }
    )
    for (const element of elements) observer.observe(element)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return activeId
}

/** Reading progress through the whole page, 0 at the top and 1 at the end. */
function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const max =
        document.documentElement.scrollHeight - window.innerHeight
      const next = Math.min(1, Math.max(0, max > 0 ? window.scrollY / max : 0))
      setProgress((previous) =>
        next === 0 || next === 1 || Math.abs(previous - next) >= 0.005
          ? next
          : previous
      )
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return progress
}

export function TableOfContents({ items }: { items: TocItem[] }) {
  const activeId = useActiveHeading(items)

  return (
    <div className="sticky top-14 h-fit ps-5 pe-4 pt-14 max-[1324px]:hidden print:hidden">
      <nav
        aria-labelledby="toc-title"
        className="flex flex-col gap-0.5"
      >
        <p
          className="pb-2 text-13-bold text-text-main-strong"
          id="toc-title"
        >
          On this page
        </p>
        <ul className="flex flex-col shadow-[inset_1px_0_0_var(--stroke-main-weak)] rtl:shadow-[inset_-1px_0_0_var(--stroke-main-weak)] forced-colors:border-s">
          {items.map((item) => {
            const active = activeId === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "flex min-h-7 items-center ps-3 transition-colors duration-150 hover:text-text-main-strong focus-visible:shadow-focus-ring focus-visible:outline-hidden motion-reduce:transition-none",
                    active
                      ? "text-13-bold text-text-main-strong shadow-[inset_1px_0_0_var(--text-main-strong)] rtl:shadow-[inset_-1px_0_0_var(--text-main-strong)] forced-colors:-ms-px forced-colors:border-s-2 forced-colors:border-[Highlight]"
                      : "text-13-regular text-text-main-weak"
                  )}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

export function MobileToc({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false)
  const activeId = useActiveHeading(items)
  const activeLabel = useMemo(
    () => items.find((item) => item.id === activeId)?.label ?? items[0]?.label ?? "",
    [activeId, items]
  )

  const progress = useScrollProgress()
  const circumference = 6 * 2 * Math.PI

  return (
    <div className="sticky top-14 z-10 flex h-11 items-center bg-surface-main-surface-0 ps-[max(--spacing(2),calc((100%-45rem)/2-var(--spacing)*2))] pe-[max(--spacing(4),calc((100%-45rem)/2))] shadow-[inset_0_calc(-1*var(--hairline))_0_var(--stroke-main-base)] max-md:hidden min-[1324px]:hidden print:hidden forced-colors:border-b">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <button
              type="button"
              aria-label={`On this page: ${activeLabel}`}
              className="flex h-7 min-w-0 items-center gap-2 rounded-6 px-2 text-14-bold text-text-main-strong transition-colors duration-150 hover:bg-surface-hover-base focus-visible:shadow-focus-ring focus-visible:outline-hidden data-popup-open:bg-surface-hover-base motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0"
            />
          }
        >
          <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
            <circle
              cx="8"
              cy="8"
              r="6"
              stroke="var(--stroke-main-base)"
              strokeWidth="1.5"
            />
            <circle
              cx="8"
              cy="8"
              r="6"
              stroke="var(--text-main-strong)"
              strokeDasharray={
                progress === 0
                  ? `0 ${circumference}`
                  : progress >= 1
                    ? undefined
                    : `${progress * circumference} ${circumference}`
              }
              strokeLinecap="round"
              strokeWidth="1.5"
              transform="rotate(-90 8 8)"
            />
          </svg>
          <span className="truncate">{activeLabel}</span>
          <span className="text-icon-main-base">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <path
                d="M8 10L11.293 13.293C11.683 13.683 12.317 13.683 12.707 13.293L16 10"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </span>
        </PopoverTrigger>
        <PopoverPortal>
          <PopoverPositioner align="start" sideOffset={4}>
            <PopoverPopup className="w-58">
              <nav
                aria-labelledby="toc-bar-title"
                className="flex flex-col gap-0.5 px-1"
              >
                <p
                  className="pb-2 text-13-bold text-text-main-strong"
                  id="toc-bar-title"
                >
                  On this page
                </p>
                <ul className="flex flex-col shadow-[inset_1px_0_0_var(--stroke-main-weak)] rtl:shadow-[inset_-1px_0_0_var(--stroke-main-weak)] forced-colors:border-s">
                  {items.map((item) => {
                    const active = activeId === item.id
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => {
                            setOpen(false)
                            document
                              .getElementById(item.id)
                              ?.focus({ preventScroll: true })
                          }}
                          aria-current={active ? "location" : undefined}
                          className={cn(
                            "flex min-h-7 items-center ps-3 transition-colors duration-150 hover:text-text-main-strong focus-visible:shadow-focus-ring focus-visible:outline-hidden motion-reduce:transition-none",
                            active
                              ? "text-13-bold text-text-main-strong shadow-[inset_1px_0_0_var(--text-main-strong)] rtl:shadow-[inset_-1px_0_0_var(--text-main-strong)] forced-colors:-ms-px forced-colors:border-s-2 forced-colors:border-[Highlight]"
                              : "text-13-regular text-text-main-weak"
                          )}
                        >
                          {item.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </PopoverPopup>
          </PopoverPositioner>
        </PopoverPortal>
      </Popover>
    </div>
  )
}
