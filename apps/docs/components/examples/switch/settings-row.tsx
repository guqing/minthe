"use client"

import { useState } from "react"
import { Switch } from "@minthe/ui/switch"

export function SwitchSettingsRowDemo() {
  const [search, setSearch] = useState(true)
  const [comments, setComments] = useState(false)

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-body">Publish to search engines</span>
          <span className="text-meta-sm text-muted-foreground">
            Added to sitemap.xml on publish.
          </span>
        </div>
        <Switch
          checked={search}
          onCheckedChange={setSearch}
          aria-label="Publish to search engines"
        />
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-body">Enable comments</span>
          <span className="text-meta-sm text-muted-foreground">
            Readers can comment on published pages.
          </span>
        </div>
        <Switch
          checked={comments}
          onCheckedChange={setComments}
          aria-label="Enable comments"
        />
      </div>
      <span className="text-meta-sm text-muted-foreground">
        Search: {search ? "on" : "off"} · Comments: {comments ? "on" : "off"}
      </span>
    </div>
  )
}
