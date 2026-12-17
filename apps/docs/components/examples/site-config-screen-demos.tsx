"use client"

import { SiteConfigScreen } from "@minthe/ui/blocks/site-config-screen"

export function SiteConfigScreenDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <SiteConfigScreen />
    </div>
  )
}

export function SiteConfigSourceDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <SiteConfigScreen defaultSourceMode />
    </div>
  )
}

export function SiteConfigBannerDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <SiteConfigScreen
        defaultSection="banner"
        defaultValue={{ showBanner: true }}
      />
    </div>
  )
}
