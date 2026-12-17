"use client"

import * as React from "react"
import { TrialBar } from "@minthe/ui/blocks/trial-bar"
import { Button } from "@minthe/ui/button"

export function TrialBarInPageHeaderDemo() {
  const [visible, setVisible] = React.useState(true)

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      {visible ? (
        <TrialBar visible={visible} onVisibleChange={setVisible} />
      ) : null}
      <div className="flex h-12 items-center gap-3 border-b border-border px-4">
        <span className="text-label text-foreground">Getting Started</span>
        <div className="ml-auto">
          {visible ? (
            <span className="text-meta-sm text-muted-foreground">
              Trial strip visible
            </span>
          ) : (
            <Button
              variant="ghost"
              size="small"
              onClick={() => setVisible(true)}
            >
              Show trial notice
            </Button>
          )}
        </div>
      </div>
      <div className="p-6">
        <p className="text-body text-muted-foreground">
          The trial strip docks above the page header and pushes content down
          without covering the toolbar.
        </p>
      </div>
    </div>
  )
}
