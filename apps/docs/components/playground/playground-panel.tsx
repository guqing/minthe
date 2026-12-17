"use client"

import type { ReactNode } from "react"
import { cn } from "@minthe/ui/cn"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@minthe/ui/select"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe/ui/segmented-control"
import { Switch } from "@minthe/ui/switch"
import { CodeBlock } from "@/components/code-block"

type PlaygroundOption = {
  label: string
  value: string
}

export type PlaygroundControl =
  | {
      type: "select"
      label: string
      value: string
      options: PlaygroundOption[]
      onChange: (value: string) => void
    }
  | {
      type: "segmented"
      label: string
      value: string
      options: PlaygroundOption[]
      onChange: (value: string) => void
    }
  | {
      type: "switch"
      label: string
      checked: boolean
      onChange: (checked: boolean) => void
    }

export function PlaygroundPanel({
  preview,
  code,
  language = "tsx",
  controls = [],
  previewClassName,
}: {
  preview: ReactNode
  code: string
  language?: string
  controls?: PlaygroundControl[]
  previewClassName?: string
}) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <div className="flex flex-col gap-1 rounded-lg bg-muted p-1">
        <figure
          data-slot="preview"
          className={cn(
            "docs-dot-grid flex min-h-[180px] w-full items-center justify-center rounded-md bg-background p-8",
            previewClassName
          )}
        >
          {preview}
        </figure>
        {controls.length > 0 ? (
          <div
            data-slot="playground-controls"
            className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-weak"
          >
            {controls.map((control) => (
              <div
                key={control.label}
                className="flex min-h-11 items-center justify-between gap-4 border-b border-border px-3 py-1.5 last:border-b-0"
              >
                <span className="text-body text-foreground">
                  {control.label}
                </span>
                <div className="flex shrink-0 items-center">
                  {control.type === "select" ? (
                    <Select
                      items={control.options}
                      value={control.value}
                      onValueChange={(value) => {
                        if (typeof value === "string") control.onChange(value)
                      }}
                    >
                      <SelectTrigger
                        aria-label={control.label}
                        className="w-40"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {control.options.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : control.type === "segmented" ? (
                    <SegmentedControl
                      aria-label={control.label}
                      value={[control.value]}
                      onValueChange={(values) => {
                        const next = Array.isArray(values)
                          ? values[0]
                          : values
                        if (typeof next === "string") control.onChange(next)
                      }}
                    >
                      {control.options.map((option) => (
                        <SegmentedControlItem
                          key={option.value}
                          value={option.value}
                        >
                          {option.label}
                        </SegmentedControlItem>
                      ))}
                    </SegmentedControl>
                  ) : (
                    <Switch
                      aria-label={control.label}
                      checked={control.checked}
                      onCheckedChange={control.onChange}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <CodeBlock code={code} language={language} collapsible={false} />
    </div>
  )
}
