"use client"

import * as React from "react"
import { SiteConfigScreen } from "@minthe/ui/blocks/site-config-screen"

export function SiteConfigAnnouncementBannerDemo() {
  const [status, setStatus] = React.useState(
    "Edit Banner message or toggle Show banner."
  )
  return (
    <div className="flex flex-col gap-2">
      <div className="h-[620px] overflow-hidden rounded-lg border border-border">
        <SiteConfigScreen
          defaultSection="banner"
          defaultValue={{
            showBanner: true,
            bannerText: "Read the v2 migration guide before upgrading.",
          }}
          onChange={(value) =>
            setStatus(
              value.showBanner
                ? `Banner on: ${value.bannerText || "Banner"}`
                : "Banner hidden"
            )
          }
        />
      </div>
      <p
        role="status"
        aria-live="polite"
        className="text-meta-sm text-muted-foreground"
      >
        {status}
      </p>
    </div>
  )
}
