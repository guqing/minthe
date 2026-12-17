"use client"

import { SiteConfigScreen } from "@minthe/ui/blocks/site-config-screen"

export function SiteConfigOpenSourceDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <SiteConfigScreen
        defaultSection="seo"
        defaultSourceMode
        defaultValue={{ name: "Acme Docs", organizationName: "Acme" }}
      />
    </div>
  )
}
