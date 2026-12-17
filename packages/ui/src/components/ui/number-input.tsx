"use client";

import * as React from "react";
import { Field, type FieldRootProps } from "@base-ui/react/field";
import { NumberField } from "@base-ui/react/number-field";
import { cn } from "@/lib/cn";

type InputSize = "base" | "small";

type NumberInputContextValue = {
  invalid: boolean;
};

const NumberInputContext = React.createContext<NumberInputContextValue>({
  invalid: false,
});

const INFO_PATH =
  "M4.43649 2.5H15.5635C15.7781 2.49999 15.9752 2.49997 16.1399 2.51343C16.3175 2.52794 16.5118 2.56116 16.7037 2.65895C16.9781 2.79877 17.2012 3.02186 17.3411 3.29627C17.4388 3.48819 17.4721 3.6825 17.4866 3.86011C17.5 4.02484 17.5 4.22191 17.5 4.43648V15.5635C17.5 15.7781 17.5 15.9752 17.4866 16.1399C17.4721 16.3175 17.4388 16.5118 17.3411 16.7037C17.2012 16.9781 16.9781 17.2012 16.7037 17.3411C16.5118 17.4388 16.3175 17.4721 16.1399 17.4866C15.9752 17.5 15.7781 17.5 15.5635 17.5H4.43648C4.22191 17.5 4.02485 17.5 3.86011 17.4866C3.6825 17.4721 3.48819 17.4388 3.29627 17.3411C3.02186 17.2012 2.79877 16.9781 2.65895 16.7037C2.56116 16.5118 2.52794 16.3175 2.51343 16.1399C2.49997 15.9752 2.49999 15.7781 2.5 15.5636V4.43649C2.49999 4.22193 2.49997 4.02484 2.51343 3.86011C2.52794 3.6825 2.56116 3.48819 2.65895 3.29627C2.79877 3.02186 3.02186 2.79877 3.29627 2.65895C3.48819 2.56116 3.6825 2.52794 3.86011 2.51343C4.02484 2.49997 4.22193 2.49999 4.43649 2.5ZM8.33334 9.16667C8.33334 8.82149 8.61316 8.54167 8.95834 8.54167H10C10.3452 8.54167 10.625 8.82149 10.625 9.16667L10.625 13.5417C10.625 13.8868 10.3452 14.1667 10 14.1667C9.65483 14.1667 9.375 13.8868 9.375 13.5417L9.375 9.79167H8.95834C8.61316 9.79167 8.33334 9.51184 8.33334 9.16667ZM10 6.04167C9.65482 6.04167 9.375 6.32149 9.375 6.66667C9.375 7.01185 9.65482 7.29167 10 7.29167C10.3452 7.29167 10.625 7.01185 10.625 6.66667C10.625 6.32149 10.3452 6.04167 10 6.04167Z";

function InfoIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
      className={className}
      {...props}
    >
      <path
        clipRule="evenodd"
        d={INFO_PATH}
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}

function PlusIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className={className}
      {...props}
    >
      <path
        d="M8 4.5V8M8 8V11.5M8 8H4.5M8 8H11.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function MinusIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
      className={className}
      {...props}
    >
      <path
        d="M4.5 8H11.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ScrubCursorSvg({ idPrefix }: { idPrefix: string }) {
  const startId = `${idPrefix}-start`;
  const endId = `${idPrefix}-end`;
  return (
    <svg
      className="block"
      aria-hidden="true"
      fill="none"
      height="12"
      viewBox="0 0 19 12"
      width="19"
    >
      <defs>
        <clipPath id={startId}>
          <rect height="12" width="8" x="0" y="0" />
        </clipPath>
        <clipPath id={endId}>
          <rect height="12" width="8" x="11" y="0" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${startId})`}>
        <path
          clipRule="evenodd"
          d="M0 5.9907V5.9957L5.997 11.9917L5.998 7.9927H7.997H10.017V11.9927L15.997 5.9917L10.017 -0.00730079L10.018 4.0117L7.997 4.0137H5.997L5.998 -0.00830078L0 5.9907ZM1.411 5.9937L4.998 2.4057L4.997 4.9927H8.497H11.018V2.4077L14.583 5.9937L11.019 9.5787L11.018 6.9937H8.497L4.998 6.9927L4.997 9.5787L1.411 5.9937Z"
          fill="#fff"
          fillRule="evenodd"
        />
        <path
          clipRule="evenodd"
          d="M8.4971 6.9932H11.0181V9.5792L14.5831 5.9932L11.0181 2.4082V5.0132H8.4971H4.9971V2.4062L1.4111 5.9932L4.9971 9.5792V6.9922L8.4971 6.9932Z"
          fill="#000"
          fillRule="evenodd"
        />
      </g>
      <g clipPath={`url(#${endId})`}>
        <g transform="translate(3 0)">
          <path
            clipRule="evenodd"
            d="M0 5.9907V5.9957L5.997 11.9917L5.998 7.9927H7.997H10.017V11.9927L15.997 5.9917L10.017 -0.00730079L10.018 4.0117L7.997 4.0137H5.997L5.998 -0.00830078L0 5.9907ZM1.411 5.9937L4.998 2.4057L4.997 4.9927H8.497H11.018V2.4077L14.583 5.9937L11.019 9.5787L11.018 6.9937H8.497L4.998 6.9927L4.997 9.5787L1.411 5.9937Z"
            fill="#fff"
            fillRule="evenodd"
          />
          <path
            clipRule="evenodd"
            d="M8.4971 6.9932H11.0181V9.5792L14.5831 5.9932L11.0181 2.4082V5.0132H8.4971H4.9971V2.4062L1.4111 5.9932L4.9971 9.5792V6.9922L8.4971 6.9932Z"
            fill="#000"
            fillRule="evenodd"
          />
        </g>
      </g>
      <rect fill="#fff" height="3.981" width="3.2" x="7.9" y="4.0117" />
      <rect fill="#000" height="1.979" width="3.2" x="7.9" y="5.0132" />
    </svg>
  );
}

export type NumberInputProps = Omit<
  React.ComponentProps<typeof NumberField.Root>,
  "render" | "className"
> & {
  invalid?: boolean;
  validate?: FieldRootProps["validate"];
  validationMode?: FieldRootProps["validationMode"];
  actionsRef?: FieldRootProps["actionsRef"];
  className?: string;
};

function NumberInput({
  className,
  invalid = false,
  validate,
  validationMode,
  actionsRef,
  disabled,
  children,
  ...props
}: NumberInputProps) {
  return (
    <NumberInputContext.Provider value={{ invalid: Boolean(invalid) }}>
      <Field.Root
        invalid={invalid}
        validate={validate}
        validationMode={validationMode}
        actionsRef={actionsRef}
        disabled={disabled}
        data-component-item="number-input"
        data-input-field=""
        className={cn(
          "group/field flex min-w-0 flex-col gap-1.5 data-disabled:cursor-not-allowed data-disabled:opacity-50 print:break-inside-avoid",
          className,
        )}
        render={
          <NumberField.Root
            {...props}
            disabled={disabled}
            render={<fieldset />}
          >
            {children}
          </NumberField.Root>
        }
      />
    </NumberInputContext.Provider>
  );
}

function NumberInputHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="number-input-header"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  );
}

function NumberInputLabel({
  className,
  ...props
}: React.ComponentProps<typeof Field.Label>) {
  return (
    <Field.Label
      data-component-item="number-input-label"
      className={cn(
        "flex items-center gap-1 text-13-bold text-text-main-strong group-data-disabled/field:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

function NumberInputOptional({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="number-input-optional"
      className={cn("text-13-regular text-text-main-weak", className)}
      {...props}
    />
  );
}

const descriptionClass =
  "flex items-start gap-1 text-13-regular text-text-main-base [:where([class~='group/field']):has([data-input-error])_&]:hidden [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-weaker";

function NumberInputDescription({
  className,
  children,
  icon,
  ...props
}: React.ComponentProps<"p"> & { icon?: React.ReactNode }) {
  return (
    <Field.Description
      data-component-item="number-input-description"
      className={cn(descriptionClass, className)}
      {...props}
    >
      {icon === undefined ? (
        <InfoIcon data-component-item="number-input-description-icon" />
      ) : (
        icon
      )}
      <span data-component-item="number-input-description-text">
        {children}
      </span>
    </Field.Description>
  );
}

export type NumberInputErrorProps = React.ComponentProps<"div"> & {
  match?: boolean | keyof ValidityState;
  icon?: React.ReactNode;
};

function NumberInputError({
  className,
  children,
  match = true,
  icon,
  ...props
}: NumberInputErrorProps) {
  const context = React.useContext(NumberInputContext);
  if (match === false) return null;
  if (typeof match === "boolean") {
    if (match && !context.invalid) return null;
  } else if (!context.invalid) {
    return null;
  }
  return (
    <div
      data-component-item="number-input-error"
      role="alert"
      className={cn(
        "hidden items-start gap-1 has-data-input-error:flex [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-alert-destructive",
        className,
      )}
      {...props}
    >
      {icon === undefined ? (
        <InfoIcon data-component-item="number-input-error-icon" />
      ) : (
        icon
      )}
      <span className="sr-only select-none">Error:</span>
      <div
        data-component-item="number-input-error-text"
        data-input-error=""
        data-invalid=""
        className="text-13-regular text-text-alert-destructive"
      >
        {children}
      </div>
    </div>
  );
}

const groupClass =
  "relative flex w-full items-center rounded-6 [--inset-hairline:max(var(--dp,0px),round(var(--hairline,0.5px),var(--dp,0.015625px)))] [print-color-adjust:exact] forced-colors:border forced-colors:group-data-disabled/field:border-[GrayText] after:pointer-events-none after:absolute after:inset-0 after:rounded-6 after:shadow-weak bg-surface-main-surface-1 not-has-data-number-stepper:group-not-data-disabled/field:hover:bg-hover-base-surface-main-surface-1 not-has-data-number-stepper:group-not-data-disabled/field:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-1 not-has-[>[data-number-stepper]+input]:not-has-[>input+[data-number-stepper]]:group-not-data-invalid/field:group-data-focused/field:after:shadow-weak-focus group-not-data-disabled/field:group-data-invalid/field:after:shadow-weak-destructive forced-colors:group-not-data-disabled/field:group-data-invalid/field:border-2";

export type NumberInputGroupProps = React.ComponentProps<
  typeof NumberField.Group
> & {
  size: InputSize;
  surface?: 1 | 2;
};

function NumberInputGroup({
  size,
  surface = 1,
  className,
  ...props
}: NumberInputGroupProps) {
  return (
    <NumberField.Group
      data-component-item="number-input-group"
      data-size={size}
      data-surface={surface}
      className={cn(
        groupClass,
        surface === 2 && "bg-surface-main-surface-2",
        className,
      )}
      {...props}
    />
  );
}

const controlClass =
  "w-full min-w-0 flex-1 border-0 autofill-reset bg-transparent py-1.5 ps-2 pe-1.5 text-14-regular text-text-main-strong tabular-nums outline-hidden placeholder:text-text-main-weak autofill:bg-clip-text focus:ring-0 in-data-[size=small]:py-1 in-[[data-size]:has(>[data-input-addon=end])]:pe-2 data-com-onepassword-filled:bg-clip-text data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 has-[+[data-number-stepper]]:pe-0 [[data-number-stepper]+&]:ps-0 [[data-number-stepper]+&:has(+[data-number-stepper])]:text-center has-[+[data-number-stepper]]:group-not-data-invalid/field:focus:shadow-weak-focus [[data-number-stepper]+&]:group-not-data-invalid/field:focus:shadow-weak-focus";

function NumberInputControl({
  className,
  ...props
}: React.ComponentProps<typeof NumberField.Input>) {
  return (
    <NumberField.Input
      data-component-item="number-input-control"
      className={cn(controlClass, className)}
      {...props}
    />
  );
}

const stepperClass =
  "relative my-(--inset-hairline) flex w-8 cursor-interactive touch-manipulation items-center justify-center self-stretch text-text-main-base outline-hidden first:ms-(--inset-hairline) first:rounded-s-[calc(var(--corner-6)-var(--inset-hairline))] last:me-(--inset-hairline) last:rounded-e-[calc(var(--corner-6)-var(--inset-hairline))] in-data-[size=small]:w-7 forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 [&_svg]:text-icon-main-base first:after:absolute first:after:inset-y-0 first:after:end-0 first:after:w-(--inset-hairline) first:after:bg-stroke-main-base forced-colors:first:after:bg-[CanvasText] last:before:absolute last:before:inset-y-0 last:before:start-0 last:before:w-(--inset-hairline) last:before:bg-stroke-main-base forced-colors:last:before:bg-[CanvasText] not-data-disabled:hover:bg-surface-hover-base data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

function NumberInputIncrement({
  className,
  children,
  "aria-label": ariaLabel = "Increase",
  ...props
}: React.ComponentProps<typeof NumberField.Increment>) {
  return (
    <NumberField.Increment
      data-component-item="number-input-increment"
      data-number-stepper=""
      aria-label={ariaLabel}
      className={cn(stepperClass, className)}
      {...props}
    >
      {children ?? (
        <PlusIcon data-component-item="number-input-increment-icon" />
      )}
    </NumberField.Increment>
  );
}

function NumberInputDecrement({
  className,
  children,
  "aria-label": ariaLabel = "Decrease",
  ...props
}: React.ComponentProps<typeof NumberField.Decrement>) {
  return (
    <NumberField.Decrement
      data-component-item="number-input-decrement"
      data-number-stepper=""
      aria-label={ariaLabel}
      className={cn(stepperClass, className)}
      {...props}
    >
      {children ?? (
        <MinusIcon data-component-item="number-input-decrement-icon" />
      )}
    </NumberField.Decrement>
  );
}

const scrubSuffixClass =
  "relative flex cursor-scrub items-center gap-1 self-stretch select-none [print-color-adjust:exact] ps-1 pe-1.5 text-icon-main-weak [&_svg]:size-4 [&_svg]:shrink-0 group-not-data-disabled/field:not-data-readonly:hover:text-icon-main-base data-scrubbing:text-icon-main-base group-data-disabled/field:cursor-not-allowed data-readonly:cursor-auto";

const scrubAddonClass =
  "relative flex cursor-scrub items-center gap-1 self-stretch select-none [print-color-adjust:exact] my-(--inset-hairline) me-(--inset-hairline) rounded-e-[calc(var(--corner-6)-var(--inset-hairline))] bg-surface-main-surface-0 px-2 text-14-regular text-text-main-base after:absolute after:inset-y-0 after:start-0 after:w-(--inset-hairline) after:bg-stroke-main-base forced-colors:after:bg-[CanvasText] group-not-data-disabled/field:not-data-readonly:hover:text-text-main-strong data-scrubbing:text-text-main-strong group-data-disabled/field:cursor-not-allowed data-readonly:cursor-auto";

export type NumberInputScrubAreaProps = React.ComponentProps<
  typeof NumberField.ScrubArea
> & {
  variant?: "suffix" | "addon";
};

function NumberInputScrubArea({
  variant = "suffix",
  className,
  children,
  ...props
}: NumberInputScrubAreaProps) {
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <NumberField.ScrubArea
      data-component-item="number-input-scrub-area"
      data-input-addon={variant === "addon" ? "end" : undefined}
      className={cn(
        variant === "addon" ? scrubAddonClass : scrubSuffixClass,
        className,
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute start-(--scrub-x) top-(--scrub-y) z-1 hidden -translate-1/2 drop-shadow-[0_1px_1px_rgb(0_0_0/0.5)] in-data-locked:block rtl:translate-x-1/2 [&>svg]:size-auto!"
      >
        <ScrubCursorSvg idPrefix={id} />
      </span>
    </NumberField.ScrubArea>
  );
}

function NumberInputScrubAreaCursor({
  className,
  ...props
}: React.ComponentProps<typeof NumberField.ScrubAreaCursor>) {
  return (
    <NumberField.ScrubAreaCursor
      data-component-item="number-input-scrub-area-cursor"
      className={cn("drop-shadow-weak", className)}
      {...props}
    />
  );
}

const NumberInputNamespace = Object.assign(NumberInput, {
  Root: NumberInput,
  Control: NumberInputControl,
  Decrement: NumberInputDecrement,
  Description: NumberInputDescription,
  Error: NumberInputError,
  Group: NumberInputGroup,
  Header: NumberInputHeader,
  Increment: NumberInputIncrement,
  Label: NumberInputLabel,
  ScrubArea: NumberInputScrubArea,
})

export {
  NumberInputNamespace as NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputDescription,
  NumberInputError,
  NumberInputGroup,
  NumberInputHeader,
  NumberInputIncrement,
  NumberInputLabel,
  NumberInputOptional,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
};
