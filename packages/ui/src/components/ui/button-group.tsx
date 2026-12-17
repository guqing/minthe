import * as React from "react"
import { cn } from "@/lib/cn"

const BUTTON_GROUP_CLASSES =
  "relative isolate inline-flex w-fit items-stretch rounded-6 align-middle [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:rounded-6 has-[>:is([data-variant=primary],[data-variant=secondary],[data-variant=destructive])]:after:shadow-weak has-[>[data-variant=brand]]:after:shadow-weak-brand [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])]:relative [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):focus-visible]:z-1 [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:focus-visible)]:shadow-none [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:rounded-s-none [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-last-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:rounded-e-none [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]))]:rounded-s-[inherit] [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):nth-last-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]))]:rounded-e-[inherit] [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:pointer-events-none [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:absolute [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:inset-y-(--hairline) [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:start-0 [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:w-(--hairline) [&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:bg-stroke-main-base forced-colors:[&>:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:bg-[CanvasText] [&>:is([data-variant=brand],[data-variant=primary]):not([hidden]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:bg-stroke-main-alpha forced-colors:[&>:is([data-variant=brand],[data-variant=primary]):not([hidden]):not(:nth-child(1_of_:not([aria-hidden],[aria-owns],[data-base-ui-focus-guard])))]:before:bg-[CanvasText]"

export type ButtonGroupProps = React.ComponentProps<"div">

function ButtonGroup({ className, ...props }: ButtonGroupProps) {
  return (
    <div
      data-component-item="button-group"
      data-slot="button-group"
      data-component="button-group"
      className={cn(BUTTON_GROUP_CLASSES, className)}
      {...props}
    />
  )
}

const ButtonGroupNamespace = Object.assign(ButtonGroup, {
  Root: ButtonGroup,
})

export { ButtonGroupNamespace as ButtonGroup }
