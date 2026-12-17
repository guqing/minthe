"use client"

import { useState } from "react"
import { Skeleton } from "@minthe/ui/skeleton"
import { Switch } from "@minthe/ui/switch"

const items = ["Design tokens", "Component docs", "Deployment guide"]

export function SkeletonLoadingDemo() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <label className="flex items-center justify-between gap-4 text-body">
        Show placeholder
        <Switch
          checked={loading}
          onCheckedChange={setLoading}
          aria-label="Show placeholder"
        />
      </label>
      {loading ? (
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ) : (
        <ul className="flex flex-col gap-2 text-body">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
