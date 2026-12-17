import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/cn"

const listVariants = cva(
  "flex flex-col gap-1.5 text-body-lg text-foreground",
  {
    variants: {
      variant: {
        bullet: "list-disc pl-5 marker:text-muted-foreground [&>li]:pl-0.5",
        numbered:
          "list-decimal pl-5 marker:text-muted-foreground [&>li]:pl-0.5",
        checked:
          "list-none pl-0 [&>li]:relative [&>li]:pl-6 [&>li]:before:absolute [&>li]:before:top-[5px] [&>li]:before:left-0 [&>li]:before:size-3.5 [&>li]:before:rounded-sm [&>li]:before:border [&>li]:before:border-brand [&>li]:before:bg-brand [&>li]:before:content-[''] [&>li]:after:absolute [&>li]:after:top-[8px] [&>li]:after:left-[5px] [&>li]:after:h-[7px] [&>li]:after:w-[4px] [&>li]:after:rotate-45 [&>li]:after:border-r [&>li]:after:border-b [&>li]:after:border-brand-foreground [&>li]:after:content-['']",
      },
    },
    defaultVariants: {
      variant: "bullet",
    },
  }
)

export type ListVariant = NonNullable<VariantProps<typeof listVariants>["variant"]>

export interface ListProps
  extends Omit<React.ComponentProps<"ul">, "type">,
    VariantProps<typeof listVariants> {
  start?: number
  reversed?: boolean
}

function List({
  className,
  variant = "bullet",
  start,
  reversed,
  ...props
}: ListProps) {
  const classes = cn(listVariants({ variant }), className)

  if (variant === "numbered") {
    return (
      <ol
        data-slot="list"
        data-component="list"
        data-variant={variant}
        start={start}
        reversed={reversed}
        className={classes}
        {...(props as React.ComponentProps<"ol">)}
      />
    )
  }

  return (
    <ul
      data-slot="list"
      data-component="list"
      data-variant={variant}
      className={classes}
      {...props}
    />
  )
}

function ListItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="list-item"
      className={cn("min-w-0", className)}
      {...props}
    />
  )
}

export { List, ListItem, listVariants }
