"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChartColumn,
  House,
  Inbox,
  Leaf,
  LifeBuoy,
  Orbit,
  Plug,
  Rocket,
  Settings,
  Sparkles,
} from "lucide-react"
import { Button } from "@minthe-ui/ui/button"
import { Separator } from "@minthe-ui/ui/separator"
import { cn } from "@minthe-ui/ui/cn"
import { ProfileMenu } from "./profile-menu"

type RailItem = {
  href: string
  label: string
  icon: typeof House
  active: (pathname: string) => boolean
}

const primaryItems: RailItem[] = [
  {
    href: "/editor",
    label: "Home",
    icon: House,
    active: (pathname) => pathname === "/" || pathname.startsWith("/editor"),
  },
  {
    href: "/publishes",
    label: "Publishes",
    icon: Rocket,
    active: (pathname) => pathname.startsWith("/publishes"),
  },
  {
    href: "/analytics",
    label: "Analytics",
    icon: ChartColumn,
    active: (pathname) => pathname.startsWith("/analytics"),
  },
  {
    href: "/autopilot",
    label: "Autopilot",
    icon: Orbit,
    active: (pathname) => pathname.startsWith("/autopilot"),
  },
  {
    href: "/assistant",
    label: "Assistant",
    icon: Sparkles,
    active: (pathname) => pathname.startsWith("/assistant"),
  },
  {
    href: "/mcp",
    label: "MCP",
    icon: Plug,
    active: (pathname) => pathname.startsWith("/mcp"),
  },
  {
    href: "/settings/domain",
    label: "Settings",
    icon: Settings,
    active: (pathname) => pathname.startsWith("/settings"),
  },
]

const inboxItem: RailItem = {
  href: "/inbox",
  label: "Inbox",
  icon: Inbox,
  active: (pathname) => pathname.startsWith("/inbox"),
}

function railLinkClass(active: boolean) {
  return cn(
    "flex size-8 items-center justify-center rounded-md outline-none transition-colors focus-visible:shadow-focus-ring",
    active
      ? "bg-surface-raised text-foreground shadow-weak"
      : "text-icon hover:bg-accent hover:text-foreground"
  )
}

export function Rail() {
  const pathname = usePathname()

  return (
    <aside
      aria-label="Dashboard navigation"
      data-testid="rail"
      className="flex w-14 shrink-0 flex-col items-center bg-rail py-2"
    >
      <Link
        href="/editor"
        aria-label="Project and organization menu"
        className="flex size-7 items-center justify-center rounded-md bg-brand text-brand-foreground shadow-weak outline-none focus-visible:shadow-focus-ring"
      >
        <Leaf className="size-4" aria-hidden="true" />
      </Link>
      <Separator className="my-2 w-6" />
      <nav
        aria-label="Main navigation"
        className="flex w-full flex-1 flex-col items-center gap-1 px-3"
      >
        {primaryItems.map((item) => {
          const active = item.active(pathname)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              title={item.label}
              className={railLinkClass(active)}
            >
              <Icon className="size-4" aria-hidden="true" />
            </Link>
          )
        })}
      </nav>
      <div className="flex flex-col items-center gap-1 px-3">
        <Separator className="mb-2 w-6" />
        <Link
          href={inboxItem.href}
          aria-label={inboxItem.label}
          aria-current={inboxItem.active(pathname) ? "page" : undefined}
          title={inboxItem.label}
          className={railLinkClass(inboxItem.active(pathname))}
        >
          <Inbox className="size-4" aria-hidden="true" />
        </Link>
        <Button
          variant="ghost"
          size="base"
          shape="square"
          aria-label="Get help"
          title="Get help"
          className="size-8"
        >
          <LifeBuoy aria-hidden="true" />
        </Button>
        <Separator className="my-1 w-6" />
        <ProfileMenu />
      </div>
    </aside>
  )
}
