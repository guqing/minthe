"use client"

import { useId, type ReactNode } from "react"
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
  ariaLabel = "Component playground preview",
}: {
  preview: ReactNode
  code: string
  language?: string
  controls?: PlaygroundControl[]
  previewClassName?: string
  ariaLabel?: string
}) {
  const controlIdBase = useId()
  // Reference demo playgrounds ("… demo") collapse long code to ten lines;
  // "… playground preview" pages show the full snippet.
  const collapseCode =
    !ariaLabel.endsWith("playground preview") &&
    code.split("\n").length > 11

  return (
    <div className="flex w-full min-w-0 flex-col gap-1 rounded-8 bg-surface-main-surface-sunken-1 p-1">
      <figure
        data-slot="preview"
        data-stage=""
        aria-label={ariaLabel}
        className={cn(
          ariaLabel.endsWith("playground preview") ? "min-h-82.5" : "min-h-75",
          "@container relative z-1 flex items-center-safe justify-center-safe overflow-auto rounded-6 bg-surface-main-surface-0 bg-[radial-gradient(circle,var(--gray-6)_0.75px,transparent_0.75px)] bg-size-[16px_16px] bg-repeat-round p-8 shadow-weak-no-inset after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-(--shadow-part-inset) print:break-inside-avoid print:overflow-visible forced-colors:border",
          previewClassName
        )}
      >
        {preview}
      </figure>
      {controls.length > 0 ? (
        <div
          data-slot="playground-controls"
          className="relative z-1 flex flex-col overflow-hidden rounded-6 bg-surface-main-surface-0 shadow-weak-no-inset after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-(--shadow-part-inset) print:break-inside-avoid forced-colors:border"
        >
          {controls.map((control, index) => {
            const labelId = `${controlIdBase}-${index}`
            const Row = control.type === "switch" ? "label" : "div"
            return (
            <Row
              key={control.label}
              className={cn(
                "flex min-h-11 items-center gap-4 py-1.5 ps-4 pe-2.5 not-first:shadow-[inset_0_var(--hairline)_0_var(--stroke-main-base)] forced-colors:not-first:border-t",
                control.type === "switch" && "cursor-interactive"
              )}
            >
              <span
                id={labelId}
                className="shrink-0 text-14-bold text-text-main-strong"
              >
                {control.label}
              </span>
              <div className="flex min-w-0 flex-1 justify-end">
                {control.type === "select" ? (
                  <div className="w-40 max-w-full">
                    <Select
                      items={control.options}
                      value={control.value}
                      onValueChange={(value) => {
                        if (typeof value === "string") control.onChange(value)
                      }}
                    >
                      <SelectTrigger
                        aria-labelledby={labelId}
                        size="small"
                        className="w-full"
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
                  </div>
                ) : control.type === "segmented" ? (
                  <SegmentedControl
                    aria-labelledby={labelId}
                    size="small"
                    value={[control.value]}
                    onValueChange={(values) => {
                      const next = Array.isArray(values) ? values[0] : values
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
                    aria-labelledby={labelId}
                    checked={control.checked}
                    onCheckedChange={control.onChange}
                  />
                )}
              </div>
            </Row>
            )
          })}
        </div>
      ) : null}
      <CodeBlock
        className="-m-1 max-w-none"
        code={code}
        language={language}
        collapsible={collapseCode}
        maxLines={10}
        showCopy={false}
        aria-label={`${ariaLabel.replace(/ (?:demo|preview)$/u, "")} code`}
      />
    </div>
  )
}
