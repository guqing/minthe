import * as React from "react"
import { cn } from "@/lib/cn"

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "group/card relative flex flex-col gap-3 overflow-hidden rounded-lg border border-border bg-card p-4 text-card-foreground shadow-weak",
        className
      )}
      {...props}
    />
  )
}

export interface CardHeaderProps extends React.ComponentProps<"div"> {
  icon?: React.ReactNode
}

function CardIcon({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-icon"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-icon [&_svg]:size-4",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({
  className,
  icon,
  children,
  ...props
}: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      data-has-icon={icon ? "" : undefined}
      className={cn(
        "group/card-header grid items-start gap-x-3 gap-y-1",
        icon
          ? "grid-cols-[auto_minmax(0,1fr)_auto]"
          : "grid-cols-[minmax(0,1fr)_auto]",
        className
      )}
      {...props}
    >
      {icon ? (
        <CardIcon className="col-start-1 row-start-1">{icon}</CardIcon>
      ) : null}
      {children}
    </div>
  )
}

export interface CardTitleProps extends React.ComponentProps<"h3"> {
  href?: string
  target?: string
  rel?: string
  stretched?: boolean
}

function CardTitle({
  className,
  href,
  target,
  rel,
  stretched = false,
  children,
  ...props
}: CardTitleProps) {
  return (
    <h3
      data-slot="card-title"
      className={cn(
        "col-start-1 text-heading-sm text-foreground group-data-[has-icon]/card-header:col-start-2",
        className
      )}
      {...props}
    >
      {href ? (
        <a
          data-slot="card-title-link"
          data-stretched={stretched ? "" : undefined}
          href={href}
          target={target}
          rel={rel}
          className={cn(
            "rounded-sm outline-none hover:underline focus-visible:shadow-focus-ring",
            stretched &&
              "after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:shadow-none focus-visible:after:shadow-focus-ring"
          )}
        >
          {children}
        </a>
      ) : (
        children
      )}
    </h3>
  )
}

function CardDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn(
        "col-start-1 text-body text-muted-foreground group-data-[has-icon]/card-header:col-start-2",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end group-data-[has-icon]/card-header:col-start-3",
        className
      )}
      {...props}
    />
  )
}

function CardMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-media"
      className={cn(
        "-mx-4 -mt-4 mb-1 overflow-hidden border-b border-border bg-muted [&_img]:block [&_img]:h-full [&_img]:w-full [&_img]:object-cover",
        className
      )}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex flex-wrap items-center gap-2 border-t border-border pt-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardIcon,
  CardMedia,
  CardTitle,
}
