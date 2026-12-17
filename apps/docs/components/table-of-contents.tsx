"use client"

import { useEffect, useState } from "react"
import { List } from "lucide-react"
import { Button } from "@minthe/ui/button"
import { cn } from "@minthe/ui/cn"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@minthe/ui/dialog"
import type { TocItem } from "@/utils/component-doc-sections"

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "")

  useEffect(() => {
    if (!items.length) return
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element))
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          )
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: "0% 0% -75% 0%", threshold: 0 }
    )
    for (const element of elements) observer.observe(element)
    return () => observer.disconnect()
  }, [items])

  return (
    <aside className="hidden w-[234px] shrink-0 xl:block">
      <nav
        aria-label="On this page"
        className="sticky top-14 flex max-h-[calc(100dvh-3.5rem)] flex-col gap-2 overflow-y-auto pt-8"
      >
        <span className="text-meta text-muted-foreground">On this page</span>
        <ul className="flex flex-col">
          {items.map((item) => {
            const active = activeId === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "block border-l py-1 pl-3 text-body transition-colors outline-none focus-visible:shadow-focus-ring",
                    active
                      ? "border-foreground text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export function MobileToc({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="xl:hidden">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              variant="secondary"
              size="small"
              className="justify-start"
            />
          }
        >
          <List />
          On this page
        </DialogTrigger>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>On this page</DialogTitle>
            <DialogDescription>{items.length} sections</DialogDescription>
          </DialogHeader>
          <nav aria-label="On this page">
            <ul className="flex flex-col gap-0.5">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-sm px-2 py-1.5 text-body text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:shadow-focus-ring"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </DialogContent>
      </Dialog>
    </div>
  )
}
