"use client"

import { useState } from "react"
import { Checkbox } from "@minthe/ui/checkbox"

export function CheckboxCheckedDemo() {
  const [checked, setChecked] = useState(true)

  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-2 text-body">
        <Checkbox checked={checked} onCheckedChange={setChecked} />
        Publish to search engines
      </label>
      <span className="text-meta-sm text-muted-foreground">
        {checked ? "Included in sitemap.xml" : "Excluded from search results"}
      </span>
    </div>
  )
}
