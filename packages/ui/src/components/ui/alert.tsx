import * as React from "react"
import { cn } from "@/lib/cn"
import { Button, type ButtonProps } from "@/components/ui/button"

export type AlertVariant =
  | "default"
  | "destructive"
  | "success"
  | "warning"
  | "info"

export type AlertLayout = "default" | "banner"

const alertBaseClass =
  "group/alert @container/alert relative flex w-full flex-wrap gap-2.5 py-2.5 [print-color-adjust:exact] after:pointer-events-none after:absolute after:inset-0 after:border-y after:border-(--alert-stroke) print:break-inside-avoid"

const alertLayoutClass: Record<AlertLayout, string> = {
  default:
    "min-h-0 items-start rounded-box-6 px-3 after:rounded-box-6 after:border-x",
  banner: "items-center px-4",
}

const alertVariantClass: Record<AlertVariant, string> = {
  default:
    "bg-surface-main-surface-2 text-text-main-strong [--alert-icon:var(--icon-main-base)] [--alert-ink:initial] [--alert-stroke-strong:initial] [--alert-stroke:var(--stroke-main-weak)] selection:bg-gray-5 dark:selection:bg-gray-7 [[data-component-item=alert]:not([data-variant=default])_&]:[--folium-code-bg:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--folium-code-stroke:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--folium-code:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--folium-heading:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--folium-marker:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--folium-strong:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--kbd-bg:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--kbd-stroke:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--kbd-text:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--link-icon:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--link-stroke:initial] [[data-component-item=alert]:not([data-variant=default])_&]:[--link-text:initial]",
  destructive:
    "bg-surface-alert-destructive text-text-alert-destructive [--alert-icon:var(--icon-alert-destructive)] [--alert-ink:var(--text-alert-destructive)] [--alert-stroke-strong:var(--stroke-alert-destructive-strong)] [--alert-stroke:var(--stroke-alert-destructive)] [--folium-code-bg:var(--white-a8)] [--folium-code-stroke:var(--stroke-alert-destructive)] [--folium-code:var(--text-alert-destructive)] [--folium-heading:var(--text-alert-destructive)] [--folium-marker:var(--text-alert-destructive)] [--folium-strong:var(--text-alert-destructive)] [--kbd-bg:var(--white-a8)] [--kbd-stroke:var(--stroke-alert-destructive)] [--kbd-text:var(--text-alert-destructive)] [--link-icon:var(--icon-alert-destructive)] [--link-stroke:var(--stroke-alert-destructive-strong)] [--link-text:var(--text-alert-destructive)] selection:bg-red-5 selection:text-red-12 dark:[--folium-code-bg:var(--black-a4)] dark:[--kbd-bg:var(--black-a4)]",
  success:
    "bg-surface-alert-success text-text-alert-success [--alert-icon:var(--icon-alert-success)] [--alert-ink:var(--text-alert-success)] [--alert-stroke-strong:var(--stroke-alert-success-strong)] [--alert-stroke:var(--stroke-alert-success)] [--folium-code-bg:var(--white-a8)] [--folium-code-stroke:var(--stroke-alert-success)] [--folium-code:var(--text-alert-success)] [--folium-heading:var(--text-alert-success)] [--folium-marker:var(--text-alert-success)] [--folium-strong:var(--text-alert-success)] [--kbd-bg:var(--white-a8)] [--kbd-stroke:var(--stroke-alert-success)] [--kbd-text:var(--text-alert-success)] [--link-icon:var(--icon-alert-success)] [--link-stroke:var(--stroke-alert-success-strong)] [--link-text:var(--text-alert-success)] selection:bg-green-5 selection:text-green-12 dark:[--folium-code-bg:var(--black-a4)] dark:[--kbd-bg:var(--black-a4)]",
  warning:
    "bg-surface-alert-warning text-text-alert-warning [--alert-icon:var(--icon-alert-warning)] [--alert-ink:var(--text-alert-warning)] [--alert-stroke-strong:var(--stroke-alert-warning-strong)] [--alert-stroke:var(--stroke-alert-warning)] [--folium-code-bg:var(--white-a8)] [--folium-code-stroke:var(--stroke-alert-warning)] [--folium-code:var(--text-alert-warning)] [--folium-heading:var(--text-alert-warning)] [--folium-marker:var(--text-alert-warning)] [--folium-strong:var(--text-alert-warning)] [--kbd-bg:var(--white-a8)] [--kbd-stroke:var(--stroke-alert-warning)] [--kbd-text:var(--text-alert-warning)] [--link-icon:var(--icon-alert-warning)] [--link-stroke:var(--stroke-alert-warning-strong)] [--link-text:var(--text-alert-warning)] selection:bg-orange-5 selection:text-orange-12 dark:[--folium-code-bg:var(--black-a4)] dark:[--kbd-bg:var(--black-a4)]",
  info: "bg-surface-alert-info text-text-alert-info [--alert-icon:var(--icon-alert-info)] [--alert-ink:var(--text-alert-info)] [--alert-stroke-strong:var(--stroke-alert-info-strong)] [--alert-stroke:var(--stroke-alert-info)] [--folium-code-bg:var(--white-a8)] [--folium-code-stroke:var(--stroke-alert-info)] [--folium-code:var(--text-alert-info)] [--folium-heading:var(--text-alert-info)] [--folium-marker:var(--text-alert-info)] [--folium-strong:var(--text-alert-info)] [--kbd-bg:var(--white-a8)] [--kbd-stroke:var(--stroke-alert-info)] [--kbd-text:var(--text-alert-info)] [--link-icon:var(--icon-alert-info)] [--link-stroke:var(--stroke-alert-info-strong)] [--link-text:var(--text-alert-info)] selection:bg-blue-5 selection:text-blue-12 dark:[--folium-code-bg:var(--black-a4)] dark:[--kbd-bg:var(--black-a4)]",
}

function DefaultIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
      <path
        d="M14.375 16.25C14.7202 16.25 15 16.5298 15 16.875C15 17.2202 14.7202 17.5 14.375 17.5H5.625C5.27982 17.5 5 17.2202 5 16.875C5 16.5298 5.27982 16.25 5.625 16.25H14.375Z"
        fill="currentColor"
      />
      <path
        d="M3.125 5C3.47018 5 3.75 5.27982 3.75 5.625V14.375C3.75 14.7202 3.47018 15 3.125 15C2.77982 15 2.5 14.7202 2.5 14.375V5.625C2.5 5.27982 2.77982 5 3.125 5Z"
        fill="currentColor"
      />
      <path
        d="M16.875 5C17.2202 5 17.5 5.27982 17.5 5.625V14.375C17.5 14.7202 17.2202 15 16.875 15C16.5298 15 16.25 14.7202 16.25 14.375V5.625C16.25 5.27982 16.5298 5 16.875 5Z"
        fill="currentColor"
      />
      <path
        d="M12.7083 5.83333C13.5137 5.83333 14.1667 6.48625 14.1667 7.29167V12.7083C14.1667 13.5137 13.5137 14.1667 12.7083 14.1667H7.29167C6.48625 14.1667 5.83333 13.5137 5.83333 12.7083V7.29167C5.83333 6.48625 6.48625 5.83333 7.29167 5.83333H12.7083Z"
        fill="currentColor"
      />
      <path
        d="M14.375 2.5C14.7202 2.5 15 2.77982 15 3.125C15 3.47018 14.7202 3.75 14.375 3.75H5.625C5.27982 3.75 5 3.47018 5 3.125C5 2.77982 5.27982 2.5 5.625 2.5H14.375Z"
        fill="currentColor"
      />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
      <path
        clipRule="evenodd"
        d="M4.43649 2.5H15.5635C15.7781 2.49999 15.9752 2.49997 16.1399 2.51343C16.3175 2.52794 16.5118 2.56116 16.7037 2.65895C16.9781 2.79877 17.2012 3.02186 17.3411 3.29627C17.4388 3.48819 17.4721 3.6825 17.4866 3.86011C17.5 4.02484 17.5 4.22191 17.5 4.43648V15.5635C17.5 15.7781 17.5 15.9752 17.4866 16.1399C17.4721 16.3175 17.4388 16.5118 17.3411 16.7037C17.2012 16.9781 16.9781 17.2012 16.7037 17.3411C16.5118 17.4388 16.3175 17.4721 16.1399 17.4866C15.9752 17.5 15.7781 17.5 15.5635 17.5H4.43648C4.22191 17.5 4.02485 17.5 3.86011 17.4866C3.6825 17.4721 3.48819 17.4388 3.29627 17.3411C3.02186 17.2012 2.79877 16.9781 2.65895 16.7037C2.56116 16.5118 2.52794 16.3175 2.51343 16.1399C2.49997 15.9752 2.49999 15.7781 2.5 15.5636V4.43649C2.49999 4.22193 2.49997 4.02484 2.51343 3.86011C2.52794 3.6825 2.56116 3.48819 2.65895 3.29627C2.79877 3.02186 3.02186 2.79877 3.29627 2.65895C3.48819 2.56116 3.6825 2.52794 3.86011 2.51343C4.02484 2.49997 4.22193 2.49999 4.43649 2.5ZM8.33334 9.16667C8.33334 8.82149 8.61316 8.54167 8.95834 8.54167H10C10.3452 8.54167 10.625 8.82149 10.625 9.16667L10.625 13.5417C10.625 13.8868 10.3452 14.1667 10 14.1667C9.65483 14.1667 9.375 13.8868 9.375 13.5417L9.375 9.79167H8.95834C8.61316 9.79167 8.33334 9.51184 8.33334 9.16667ZM10 6.04167C9.65482 6.04167 9.375 6.32149 9.375 6.66667C9.375 7.01185 9.65482 7.29167 10 7.29167C10.3452 7.29167 10.625 7.01185 10.625 6.66667C10.625 6.32149 10.3452 6.04167 10 6.04167Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

function SuccessIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
      <path
        clipRule="evenodd"
        d="M4.43649 2.5C4.22194 2.49999 4.02484 2.49997 3.86011 2.51343C3.6825 2.52794 3.48819 2.56116 3.29627 2.65895C3.02186 2.79877 2.79877 3.02186 2.65895 3.29627C2.56116 3.48819 2.52794 3.6825 2.51343 3.86011C2.49997 4.02484 2.49999 4.22189 2.5 4.43644V15.5635C2.49999 15.7781 2.49997 15.9752 2.51343 16.1399C2.52794 16.3175 2.56116 16.5118 2.65895 16.7037C2.79877 16.9781 3.02186 17.2012 3.29627 17.3411C3.48819 17.4388 3.6825 17.4721 3.86011 17.4866C4.02483 17.5 4.22187 17.5 4.43641 17.5H15.5635C15.7781 17.5 15.9752 17.5 16.1399 17.4866C16.3175 17.4721 16.5118 17.4388 16.7037 17.3411C16.9781 17.2012 17.2012 16.9781 17.3411 16.7037C17.4388 16.5118 17.4721 16.3175 17.4866 16.1399C17.5 15.9752 17.5 15.7781 17.5 15.5635V4.43648C17.5 4.22191 17.5 4.02485 17.4866 3.86011C17.4721 3.6825 17.4388 3.48819 17.3411 3.29627C17.2012 3.02186 16.9781 2.79877 16.7037 2.65895C16.5118 2.56116 16.3175 2.52794 16.1399 2.51343C15.9752 2.49997 15.7781 2.49999 15.5636 2.5H4.43649ZM13.3559 8.70377C13.6 8.45969 13.6 8.06397 13.3559 7.81989C13.1118 7.57581 12.7161 7.57581 12.472 7.81989L9.16398 11.1279L7.93926 9.90322C7.69518 9.65914 7.29945 9.65914 7.05537 9.90322C6.8113 10.1473 6.8113 10.543 7.05537 10.7871L8.72204 12.4538C8.96612 12.6978 9.36185 12.6978 9.60592 12.4538L13.3559 8.70377Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

function WarningIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
      <path
        clipRule="evenodd"
        d="M4.43649 2.5C4.22193 2.49999 4.02484 2.49997 3.86011 2.51343C3.6825 2.52794 3.48819 2.56116 3.29627 2.65895C3.02186 2.79877 2.79877 3.02186 2.65895 3.29627C2.56116 3.48819 2.52794 3.6825 2.51343 3.86011C2.49997 4.02484 2.49999 4.22189 2.5 4.43644V15.5635C2.49999 15.7781 2.49997 15.9752 2.51343 16.1399C2.52794 16.3175 2.56116 16.5118 2.65895 16.7037C2.79877 16.9781 3.02186 17.2012 3.29627 17.3411C3.48819 17.4388 3.6825 17.4721 3.86011 17.4866C4.02485 17.5 4.22191 17.5 4.43648 17.5H15.5635C15.7781 17.5 15.9752 17.5 16.1399 17.4866C16.3175 17.4721 16.5118 17.4388 16.7037 17.3411C16.9781 17.2012 17.2012 16.9781 17.3411 16.7037C17.4388 16.5118 17.4721 16.3175 17.4866 16.1399C17.5 15.9752 17.5 15.7781 17.5 15.5635V4.43648C17.5 4.22191 17.5 4.02484 17.4866 3.86011C17.4721 3.6825 17.4388 3.48819 17.3411 3.29627C17.2012 3.02186 16.9781 2.79877 16.7037 2.65895C16.5118 2.56116 16.3175 2.52794 16.1399 2.51343C15.9752 2.49997 15.7781 2.49999 15.5636 2.5H4.43649ZM7.2978 9.37519C6.95262 9.37519 6.6728 9.65501 6.6728 10.0002C6.6728 10.3454 6.95262 10.6252 7.2978 10.6252H12.7083C13.0535 10.6252 13.3333 10.3454 13.3333 10.0002C13.3333 9.65501 13.0535 9.37519 12.7083 9.37519H7.2978Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

function DestructiveIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
      <path
        clipRule="evenodd"
        d="M4.43649 2.5C4.22193 2.49999 4.02484 2.49997 3.86011 2.51343C3.6825 2.52794 3.48819 2.56116 3.29627 2.65895C3.02186 2.79877 2.79877 3.02186 2.65895 3.29627C2.56116 3.48819 2.52794 3.6825 2.51343 3.86011C2.49997 4.02484 2.49999 4.22189 2.5 4.43644V15.5635C2.49999 15.7781 2.49997 15.9752 2.51343 16.1399C2.52794 16.3175 2.56116 16.5118 2.65895 16.7037C2.79877 16.9781 3.02186 17.2012 3.29627 17.3411C3.48819 17.4388 3.6825 17.4721 3.86011 17.4866C4.02485 17.5 4.22191 17.5 4.43648 17.5H15.5635C15.7781 17.5 15.9752 17.5 16.1399 17.4866C16.3175 17.4721 16.5118 17.4388 16.7037 17.3411C16.9781 17.2012 17.2012 16.9781 17.3411 16.7037C17.4388 16.5118 17.4721 16.3175 17.4866 16.1399C17.5 15.9752 17.5 15.7781 17.5 15.5635V4.43648C17.5 4.22191 17.5 4.02484 17.4866 3.86011C17.4721 3.6825 17.4388 3.48819 17.3411 3.29627C17.2012 3.02186 16.9781 2.79877 16.7037 2.65895C16.5118 2.56116 16.3175 2.52794 16.1399 2.51343C15.9752 2.49997 15.7781 2.49999 15.5636 2.5H4.43649ZM7.94195 7.05806C7.69787 6.81398 7.30214 6.81398 7.05806 7.05806C6.81398 7.30214 6.81398 7.69786 7.05806 7.94194L9.11612 10L7.05806 12.0581C6.81398 12.3021 6.81398 12.6979 7.05806 12.9419C7.30214 13.186 7.69787 13.186 7.94195 12.9419L10 10.8839L12.0581 12.9419C12.3021 13.186 12.6979 13.186 12.9419 12.9419C13.186 12.6979 13.186 12.3021 12.9419 12.0581L10.8839 10L12.9419 7.94194C13.186 7.69786 13.186 7.30214 12.9419 7.05806C12.6979 6.81398 12.3021 6.81398 12.0581 7.05806L10 9.11612L7.94195 7.05806Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

function AlertGlyph({ variant }: { variant: AlertVariant }) {
  switch (variant) {
    case "destructive":
      return <DestructiveIcon />
    case "success":
      return <SuccessIcon />
    case "warning":
      return <WarningIcon />
    case "info":
      return <InfoIcon />
    default:
      return <DefaultIcon />
  }
}

export interface AlertProps extends React.ComponentProps<"div"> {
  variant?: AlertVariant
  layout?: AlertLayout
  /** @deprecated Use layout="banner". */
  banner?: boolean
}

function Alert({
  className,
  variant = "default",
  layout,
  banner = false,
  ...props
}: AlertProps) {
  const resolvedLayout: AlertLayout = layout ?? (banner ? "banner" : "default")
  return (
    <div
      data-slot="alert"
      data-component-item="alert"
      data-variant={variant}
      data-layout={resolvedLayout}
      className={cn(
        alertBaseClass,
        alertLayoutClass[resolvedLayout],
        alertVariantClass[variant],
        className
      )}
      {...props}
    />
  )
}

const alertContentClass =
  "flex min-w-0 flex-1 flex-col justify-center self-stretch has-data-[slot=alert-description]:gap-1 group-data-[layout=default]/alert:[:where([class~='group/alert']):not(:has([data-slot=alert-description])):has([data-slot=alert-actions]>[data-slot=alert-action]:only-child)_&]:flex-auto"

function AlertContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-content"
      data-component-item="alert-content"
      className={cn(alertContentClass, className)}
      {...props}
    />
  )
}

export interface AlertTitleProps
  extends Omit<React.ComponentProps<"div">, "children"> {
  variant?: AlertVariant
  icon?: React.ReactNode
  children?: React.ReactNode
}

function AlertTitle({
  className,
  variant = "default",
  icon,
  children,
  ...props
}: AlertTitleProps) {
  return (
    <div
      data-slot="alert-title"
      data-component-item="alert-title"
      className={cn(
        "flex items-start gap-2.5 text-15-bold wrap-anywhere",
        className
      )}
      {...props}
    >
      {icon === null ? null : (
        <span
          aria-hidden="true"
          className="flex shrink-0 items-center justify-center py-0.5 text-(--alert-icon) [--spinner-arc:var(--alert-ink,var(--text-main-base))] [--spinner-track:var(--alert-stroke-strong,var(--stroke-main-strong))] [&_svg]:size-4"
          data-component-item="alert-icon"
          data-slot="alert-icon"
        >
          {icon !== undefined ? icon : <AlertGlyph variant={variant} />}
        </span>
      )}
      <span className="min-w-0 flex-1">{children}</span>
    </div>
  )
}

function AlertDescription({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  if (children === null || children === undefined) {
    return null
  }
  return (
    <div
      data-slot="alert-description"
      data-component-item="alert-description"
      data-folium-flow=""
      className={cn(
        "text-15-regular wrap-anywhere text-(--alert-ink,var(--text-main-base)) block-child:first:mt-2 [&>:is(ul,ol)]:[--_folium-before:calc(var(--_folium-s)*12/15)] [:where([class~='group/alert']):has(:is([data-slot=alert-title]>[data-slot=alert-icon]))_&]:ps-7.5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const alertActionsClass =
  "flex max-w-full shrink-0 flex-wrap justify-end gap-1.5 group-data-[layout=banner]/alert:self-center group-data-[layout=default]/alert:self-end @max-[24rem]/alert:group-data-[layout=default]/alert:w-full @max-[24rem]/alert:group-data-[layout=default]/alert:flex-col @max-[24rem]/alert:group-data-[layout=default]/alert:items-end @max-[24rem]/alert:group-data-[layout=default]/alert:*:data-[slot=alert-close]:order-last @max-[24rem]/alert:group-data-[layout=default]/alert:[:where([class~='group/alert']):has([data-slot=alert-icon])_&]:ms-7.5 @max-[24rem]/alert:group-data-[layout=default]/alert:[:where([class~='group/alert']):has([data-slot=alert-icon])_&]:w-[calc(100%-1.875rem)] group-data-[layout=default]/alert:[:where([class~='group/alert']):not(:has([data-slot=alert-description]))_&]:has-[>[data-slot=alert-action]:only-child]:ms-auto group-data-[layout=default]/alert:[:where([class~='group/alert']):not(:has([data-slot=alert-description]))_&]:has-[>[data-slot=alert-action]:only-child]:w-auto group-data-[layout=default]/alert:[:where([class~='group/alert']):not(:has([data-slot=alert-description]))_&]:has-[>[data-slot=alert-action]:only-child]:flex-row"

function AlertActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-actions"
      data-component-item="alert-actions"
      className={cn(alertActionsClass, className)}
      {...props}
    />
  )
}

export interface AlertActionProps
  extends Omit<ButtonProps, "variant" | "size" | "shape"> {
  variant?: NonNullable<ButtonProps["variant"]>
}

function AlertAction({
  className,
  variant = "secondary",
  ...props
}: AlertActionProps) {
  return (
    <Button
      data-slot="alert-action"
      data-component-item="alert-action"
      data-variant={variant}
      variant={variant}
      size="small"
      className={className}
      {...props}
    />
  )
}

export interface AlertCloseProps
  extends Omit<
    ButtonProps,
    | "variant"
    | "size"
    | "shape"
    | "aria-label"
    | "iconLeft"
    | "iconRight"
    | "children"
  > {
  children: React.ReactNode
}

function AlertClose({ className, children, ...props }: AlertCloseProps) {
  return (
    <Button
      data-slot="alert-close"
      data-component-item="alert-close"
      data-variant="ghost"
      variant="ghost"
      size="small"
      className={cn(
        "group-data-[layout=banner]/alert:w-7 group-data-[layout=banner]/alert:px-0 **:data-[component-item=alert-close-icon]:text-text-main-weak",
        className
      )}
      {...props}
    >
      <span className="px-1" data-component-item="button-label">
        <span
          className="group-data-[layout=banner]/alert:sr-only group-data-[layout=banner]/alert:select-none"
          data-component-item="alert-close-label"
        >
          {children}
        </span>
        <svg
          aria-hidden="true"
          className="hidden group-data-[layout=banner]/alert:block"
          data-component-item="alert-close-icon"
          fill="none"
          height="16"
          viewBox="0 0 16 16"
          width="16"
        >
          <path
            d="M4.16669 4.16663L11.8334 11.8333M11.8334 4.16663L4.16669 11.8333"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </svg>
      </span>
    </Button>
  )
}

const AlertNamespace = Object.assign(Alert, {
  Root: Alert,
  Action: AlertAction,
  Actions: AlertActions,
  Close: AlertClose,
  Content: AlertContent,
  Description: AlertDescription,
  Title: AlertTitle,
})

export {
  AlertNamespace as Alert,
  AlertActions,
  AlertClose,
  AlertContent,
  AlertDescription,
  AlertTitle,
  AlertAction,
}

export type AlertButtonVariant = NonNullable<ButtonProps["variant"]>
