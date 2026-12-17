"use client"

import { SiteConfigScreen } from "@minthe/ui/blocks/site-config-screen"

export function SiteConfigAnnouncementBannerDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <SiteConfigScreen
        defaultSection="banner"
        defaultValue={{ showBanner: true }}
      />
    </div>
  )
}
