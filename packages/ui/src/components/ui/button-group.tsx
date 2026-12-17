"use client"

import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "@/lib/cn"

export type ButtonGroupOrientation = "horizontal" | "vertical"

export type ButtonGroupRenderProp =
  | React.ReactElement
  | ((
      props: React.HTMLAttributes<HTMLElement>,
      state: Record<string, unknown>
    ) => React.ReactElement)

export interface ButtonGroupProps
  extends Omit<React.ComponentProps<"div">, "render"> {
  orientation?: ButtonGroupOrientation
  render?: ButtonGroupRenderProp
}

function ButtonGroup({
  orientation = "horizontal",
  render,
  className,
  role,
  ...props
}: ButtonGroupProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      ...props,
      role: role ?? (render ? undefined : "group"),
      "data-slot": "button-group",
      "data-component": "button-group",
      "data-orientation": orientation,
      className: cn(
        "inline-flex w-fit items-stretch [&>*]:relative [&>*]:rounded-none [&>*:focus-visible]:z-10",
        orientation === "horizontal" &&
          "flex-row [&>*:first-child]:rounded-l-md [&>*:last-child]:rounded-r-md [&>*:not(:first-child)]:[margin-inline-start:-1px] [&>*:not(:first-child)]:[border-inline-start-color:var(--color-border)]",
        orientation === "vertical" &&
          "flex-col [&>*:first-child]:rounded-t-md [&>*:last-child]:rounded-b-md [&>*:not(:first-child)]:[margin-block-start:-1px] [&>*:not(:first-child)]:[border-block-start-color:var(--color-border)]",
        className
      ),
    },
  })
}

export { ButtonGroup }
