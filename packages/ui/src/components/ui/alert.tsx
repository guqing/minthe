import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/cn"
import { Button, type ButtonProps, type ButtonSize, type ButtonVariant } from "@/components/ui/button"

const alertVariants = cva(
  "group/alert grid w-full grid-cols-[0_1fr] items-start gap-x-3 gap-y-1 rounded-lg border px-4 py-3 text-body text-foreground has-[>svg]:grid-cols-[1rem_1fr] [&>svg]:col-start-1 [&>svg]:row-start-1 [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground",
        destructive:
          "border-destructive-border bg-destructive-surface text-destructive [&>svg]:text-destructive-icon [&_[data-slot=alert-description]]:text-current [&_[data-slot=alert-description]]:opacity-80",
        success:
          "border-success-border bg-success-surface text-success [&>svg]:text-success-icon [&_[data-slot=alert-description]]:text-current [&_[data-slot=alert-description]]:opacity-80",
        warning:
          "border-warning-border bg-warning-surface text-warning [&>svg]:text-warning-icon [&_[data-slot=alert-description]]:text-current [&_[data-slot=alert-description]]:opacity-80",
        info: "border-info-border bg-info-surface text-info [&>svg]:text-info-icon [&_[data-slot=alert-description]]:text-current [&_[data-slot=alert-description]]:opacity-80",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export type AlertVariant = NonNullable<VariantProps<typeof alertVariants>["variant"]>

export interface AlertProps
  extends React.ComponentProps<"div">,
    VariantProps<typeof alertVariants> {
  banner?: boolean
}

function Alert({
  className,
  variant = "default",
  banner = false,
  role = "alert",
  ...props
}: AlertProps) {
  return (
    <div
      role={role}
      data-slot="alert"
      data-variant={variant}
      data-banner={banner ? "" : undefined}
      className={cn(
        alertVariants({ variant }),
        banner && "rounded-none border-x-0 border-t-0 px-4 py-2.5 sm:px-6",
        className
      )}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 text-label text-current", className)}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("col-start-2 text-body text-muted-foreground", className)}
      {...props}
    />
  )
}

export interface AlertActionProps extends Omit<ButtonProps, "variant" | "size"> {
  variant?: ButtonVariant
  size?: ButtonSize
}

function AlertAction({
  className,
  variant = "secondary",
  size = "small",
  ...props
}: AlertActionProps) {
  return (
    <Button
      data-slot="alert-action"
      variant={variant}
      size={size}
      className={cn("col-start-2 mt-1 w-fit justify-self-start", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
