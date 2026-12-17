"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@minthe/ui/button"
import { Spinner } from "@minthe/ui/spinner"

export function SpinnerStatusDemo() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex items-center gap-2 text-body text-muted-foreground">
        {loading ? (
          <Spinner aria-label="Syncing workspace" />
        ) : (
          <Check aria-hidden="true" className="size-4 text-success" />
        )}
        {loading ? "Syncing workspace…" : "Up to date"}
      </div>
      <Button
        variant="secondary"
        size="small"
        onClick={() => setLoading((value) => !value)}
      >
        {loading ? "Finish sync" : "Start sync"}
      </Button>
    </div>
  )
}
