"use client"

import * as React from "react"
import {
  DEFAULT_SITE_CONFIG,
  SiteConfigPreview,
  SiteConfigSource,
} from "@minthe/ui/blocks/site-config-screen"
import { Switch } from "@minthe/ui/switch"

export function SiteConfigPreviewSourceDemo() {
  const [source, setSource] = React.useState(false)
  const controlId = React.useId()
  return (
    <div className="flex max-w-md flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={controlId}
          className="cursor-pointer text-label text-foreground"
        >
          Source mode
        </label>
        <Switch
          id={controlId}
          checked={source}
          onCheckedChange={(checked) => setSource(Boolean(checked))}
        />
      </div>
      {source ? (
        <SiteConfigSource value={DEFAULT_SITE_CONFIG} />
      ) : (
        <SiteConfigPreview value={DEFAULT_SITE_CONFIG} />
      )}
    </div>
  )
}
