import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { cn } from "@/lib/cn"

const FieldInvalidContext = React.createContext(false)

export function FieldInvalidProvider({
  invalid,
  children,
}: {
  invalid?: boolean
  children: React.ReactNode
}) {
  return (
    <FieldInvalidContext.Provider value={Boolean(invalid)}>
      {children}
    </FieldInvalidContext.Provider>
  )
}

export const fieldRootClass =
  "group/field flex min-w-0 flex-col gap-1.5 data-disabled:cursor-not-allowed data-disabled:opacity-50 print:break-inside-avoid"

export const fieldHeaderClass = "flex items-center gap-1"

export const fieldLabelClass =
  "flex items-center gap-1 text-13-bold text-text-main-strong group-data-disabled/field:cursor-not-allowed"

export const fieldOptionalClass = "text-13-regular text-text-main-weak"

export const fieldDescriptionClass =
  "flex items-start gap-1 text-13-regular text-text-main-base [:where([class~='group/field']):has([data-input-error])_&]:hidden [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-weaker"

export const fieldErrorWrapperClass =
  "hidden items-start gap-1 has-data-input-error:flex [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-alert-destructive"

export const fieldErrorTextClass = "text-13-regular text-text-alert-destructive"

export const tooltipInfoButtonClass =
  "relative -m-1 inline-flex shrink-0 cursor-default touch-manipulation items-center justify-center p-1 before:pointer-events-none before:absolute before:inset-1 before:rounded-2 focus-visible:outline-hidden focus-visible:before:shadow-focus-ring group-data-disabled/field:pointer-events-none group-data-disabled/radio-field:pointer-events-none group-data-disabled/switch-field:pointer-events-none [:where([class~='group/checkbox-field']):has(button[data-disabled])_&]:pointer-events-none [:where([class~='group/option']):has(button[data-disabled])_&]:pointer-events-none"

export function SquareInfo({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
      {...props}
    >
      <path
        clipRule="evenodd"
        d="M4.43649 2.5H15.5635C15.7781 2.49999 15.9752 2.49997 16.1399 2.51343C16.3175 2.52794 16.5118 2.56116 16.7037 2.65895C16.9781 2.79877 17.2012 3.02186 17.3411 3.29627C17.4388 3.48819 17.4718 3.6825 17.4866 3.86011C17.5 4.02484 17.5 4.22191 17.5 4.43648V15.5635C17.5 15.7781 17.5 15.9752 17.4866 16.1399C17.4721 16.3175 17.4388 16.5118 17.3411 16.7037C17.2012 16.9781 16.9781 17.2012 16.7037 17.3411C16.5118 17.4388 16.3175 17.4721 16.1399 17.4866C15.9752 17.5 15.7781 17.5 15.5635 17.5H4.43648C4.22191 17.5 4.02485 17.5 3.86011 17.4866C3.6825 17.4721 3.48819 17.4388 3.29627 17.3411C3.02186 17.2012 2.79877 16.9781 2.65895 16.7037C2.56116 16.5118 2.52794 16.3175 2.51343 16.1399C2.49997 15.9752 2.49999 15.7781 2.5 15.5636V4.43649C2.49999 4.22193 2.49997 4.02484 2.51343 3.86011C2.52794 3.6825 2.56116 3.48819 2.65895 3.29627C2.79877 3.02186 3.02186 2.79877 3.29627 2.65895C3.48819 2.56116 3.6825 2.52794 3.86011 2.51343C4.02484 2.49997 4.22193 2.49999 4.43649 2.5ZM8.33334 9.16667C8.33334 8.82149 8.61316 8.54167 8.95834 8.54167H10C10.3452 8.54167 10.625 8.82149 10.625 9.16667L10.625 13.5417C10.625 13.8868 10.3452 14.1667 10 14.1667C9.65483 14.1667 9.375 13.8868 9.375 13.5417L9.375 9.79167H8.95834C8.61316 9.79167 8.33334 9.51184 8.33334 9.16667ZM10 6.04167C9.65482 6.04167 9.375 6.32149 9.375 6.66667C9.375 7.01185 9.65482 7.29167 10 7.29167C10.3452 7.29167 10.625 7.01185 10.625 6.66667C10.625 6.32149 10.3452 6.04167 10 6.04167Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

export function FieldDescriptionPart({
  part,
  icon,
  className,
  children,
  ...props
}: React.ComponentProps<"p"> & {
  part: string
  icon?: React.ReactNode
}) {
  return (
    <FieldPrimitive.Description
      data-component-item={`${part}-description`}
      className={cn(fieldDescriptionClass, className)}
      {...props}
    >
      {icon === null ? null : (
        <SquareInfo data-component-item={`${part}-description-icon`} />
      )}
      <span data-component-item={`${part}-description-text`}>
        {children}
      </span>
    </FieldPrimitive.Description>
  )
}

export function FieldErrorPart({
  part,
  icon,
  match,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  part: string
  icon?: React.ReactNode
  match?: boolean | keyof ValidityState
  children?: React.ReactNode
}) {
  const fieldInvalid = React.useContext(FieldInvalidContext)
  return (
    <div
      data-component-item={`${part}-error`}
      role="alert"
      className={cn(fieldErrorWrapperClass, className)}
    >
      {icon === null ? null : (
        <SquareInfo data-component-item={`${part}-error-icon`} />
      )}
      <span className="sr-only select-none">Error:</span>
      <FieldPrimitive.Error
        match={fieldInvalid ? true : match}
        render={
          <div
            data-component-item={`${part}-error-text`}
            data-input-error=""
            className={fieldErrorTextClass}
          />
        }
        {...props}
      >
        {children}
      </FieldPrimitive.Error>
    </div>
  )
}
