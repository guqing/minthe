"use client"

import { SiteConfigScreen } from "@minthe/ui/blocks/site-config-screen"

export function SiteConfigSourceDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <SiteConfigScreen defaultSourceMode />
    </div>
  )
}
