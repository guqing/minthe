"use client"

import type { ReactNode } from "react"
import { cn } from "@minthe-ui/ui/cn"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@minthe-ui/ui/select"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe-ui/ui/segmented-control"
import { Switch } from "@minthe-ui/ui/switch"
import styles from "@/components/foundations/foundations.module.css"

type Option = { label: string; value: string }

export type FoundationControl =
  | {
      type: "select"
      label: string
      value: string
      options: Option[]
      onChange: (value: string) => void
    }
  | {
      type: "segmented"
      label: string
      value: string
      options: Option[]
      onChange: (value: string) => void
    }
  | {
      type: "switch"
      label: string
      checked: boolean
      onChange: (checked: boolean) => void
    }

const stageClassName =
  "@container relative z-1 flex items-center-safe justify-center-safe overflow-auto rounded-6 bg-surface-main-surface-0 bg-[radial-gradient(circle,var(--gray-6)_0.75px,transparent_0.75px)] bg-size-[16px_16px] bg-repeat-round p-8 shadow-weak-no-inset after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-(--shadow-part-inset) print:break-inside-avoid print:overflow-visible forced-colors:border"

export function FoundationPlayground({
  label,
  minHeight = "min-h-60",
  children,
  controls,
  className,
}: {
  label: string
  minHeight?: string
  children: ReactNode
  controls: FoundationControl[]
  className?: string
}) {
  return (
    <div className={cn(styles.stageFrame, "not-folium")} data-markdown-ignore="">
      <figure
        aria-label={label}
        className={cn(stageClassName, minHeight, className)}
        data-stage=""
        data-markdown-ignore=""
      >
        {children}
      </figure>
      <div
        className={styles.playground}
        data-slot="playground-controls"
        data-markdown-ignore=""
      >
        {controls.map((control) => (
          <div key={control.label} className={styles.playgroundRow}>
            <span className={styles.playgroundLabel}>{control.label}</span>
            <div className={styles.playgroundControl}>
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
                    className={styles.playgroundSelect}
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
                    const next = values[0]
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
                  size="small"
                  aria-label={control.label}
                  checked={control.checked}
                  onCheckedChange={control.onChange}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
