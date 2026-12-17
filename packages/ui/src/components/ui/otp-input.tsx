"use client";

import * as React from "react";
import { Field, type FieldRootProps } from "@base-ui/react/field";
import { OTPField } from "@base-ui/react/otp-field";
import { cn } from "@/lib/cn";

type InputSize = "base" | "small";

const OTPInputContext = React.createContext<{
  invalid: boolean;
  length: number;
}>({
  invalid: false,
  length: 0,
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

export type OTPInputProps = Omit<
  React.ComponentProps<typeof OTPField.Root>,
  "render" | "className"
> & {
  invalid?: boolean;
  validate?: FieldRootProps["validate"];
  validationMode?: FieldRootProps["validationMode"];
  className?: string;
};

const OTPInput = React.forwardRef<HTMLFieldSetElement, OTPInputProps>(
  function OTPInput(
    {
      className,
      invalid = false,
      validate,
      validationMode,
      disabled,
      children,
      length,
      ...props
    },
    ref,
  ) {
    const content =
      children ??
      Array.from({ length }, (_, index) => <OTPInputSlot key={index} />);
    return (
      <OTPInputContext.Provider value={{ invalid: Boolean(invalid), length }}>
        <Field.Root
          ref={ref as React.Ref<HTMLDivElement>}
          invalid={invalid}
          validate={validate}
          validationMode={validationMode}
          disabled={disabled}
          data-component-item="otp-input"
          data-input-field=""
          className={cn(
            "group/field relative flex min-w-0 flex-col gap-1.5 data-disabled:cursor-not-allowed data-disabled:opacity-50 print:break-inside-avoid",
            className,
          )}
          render={
            <OTPField.Root
              {...props}
              length={length}
              disabled={disabled}
              render={<fieldset />}
            >
              {content}
            </OTPField.Root>
          }
        />
      </OTPInputContext.Provider>
    );
  },
);

function OTPInputHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="otp-input-header"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  );
}

function OTPInputLabel({
  className,
  ...props
}: React.ComponentProps<typeof Field.Label>) {
  return (
    <Field.Label
      data-component-item="otp-input-label"
      className={cn(
        "flex items-center gap-1 text-13-bold text-text-main-strong group-data-disabled/field:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

function OTPInputOptional({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-component-item="otp-input-optional"
      className={cn("text-13-regular text-text-main-weak", className)}
      {...props}
    />
  );
}

const descriptionClass =
  "flex items-start gap-1 text-13-regular text-text-main-base [:where([class~='group/field']):has([data-input-error])_&]:hidden [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-weaker";

function OTPInputDescription({
  className,
  children,
  icon,
  ...props
}: React.ComponentProps<"p"> & { icon?: React.ReactNode }) {
  return (
    <Field.Description
      data-component-item="otp-input-description"
      className={cn(descriptionClass, className)}
      {...props}
    >
      {icon === undefined ? (
        <InfoIcon data-component-item="otp-input-description-icon" />
      ) : (
        icon
      )}
      <span data-component-item="otp-input-description-text">{children}</span>
    </Field.Description>
  );
}

export type OTPInputErrorProps = React.ComponentProps<"div"> & {
  match?: boolean | keyof ValidityState;
  icon?: React.ReactNode;
};

function OTPInputError({
  className,
  children,
  match = true,
  icon,
  ...props
}: OTPInputErrorProps) {
  const context = React.useContext(OTPInputContext);
  if (match === false) return null;
  if (!context.invalid) return null;
  return (
    <div
      data-component-item="otp-input-error"
      role="alert"
      className={cn(
        "hidden items-start gap-1 has-data-input-error:flex [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-alert-destructive",
        className,
      )}
      {...props}
    >
      {icon === undefined ? (
        <InfoIcon data-component-item="otp-input-error-icon" />
      ) : (
        icon
      )}
      <span className="sr-only select-none">Error:</span>
      <div
        data-component-item="otp-input-error-text"
        data-input-error=""
        data-invalid=""
        className="text-13-regular text-text-alert-destructive"
      >
        {children}
      </div>
    </div>
  );
}

export type OTPInputGroupProps = React.ComponentProps<"div"> & {
  size: InputSize;
  surface?: 1 | 2;
};

function OTPInputGroup({
  size,
  surface = 1,
  className,
  ...props
}: OTPInputGroupProps) {
  return (
    <div
      data-component-item="otp-input-group"
      data-size={size}
      data-surface={surface}
      dir="ltr"
      className={cn(
        "flex w-fit max-w-full min-w-0 items-center gap-1.5 sm:gap-2",
        className,
      )}
      {...props}
    />
  );
}

const slotClass =
  "size-8 min-w-6 rounded-6 border-0 autofill-reset bg-surface-main-surface-1 p-0 text-center text-14-regular text-text-main-strong tabular-nums shadow-weak outline-hidden [print-color-adjust:exact] selection:bg-transparent placeholder:text-text-main-weak focus:ring-0 focus:placeholder:text-transparent in-data-[size=small]:size-7 in-data-[surface=2]:bg-surface-main-surface-2 not-data-disabled:not-data-readonly:hover:bg-hover-base-surface-main-surface-1 not-data-disabled:not-data-readonly:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-1 in-data-[surface=2]:not-data-disabled:not-data-readonly:hover:bg-hover-base-surface-main-surface-2 in-data-[surface=2]:not-data-disabled:not-data-readonly:[:where([class~='group/field']):has(label:hover)_&]:bg-hover-base-surface-main-surface-2 not-data-invalid:focus:shadow-weak-focus not-data-disabled:data-invalid:shadow-weak-destructive forced-colors:not-data-disabled:data-invalid:border-2 data-readonly:cursor-default data-disabled:cursor-not-allowed not-in-data-disabled:data-disabled:opacity-50 forced-colors:border forced-colors:outline-0 forced-colors:outline-solid forced-colors:focus-visible:outline-2 forced-colors:data-disabled:border-[GrayText]";

const OTPInputSlot = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<typeof OTPField.Input>
>(function OTPInputSlot({ className, "aria-label": ariaLabel, ...props }, ref) {
  const { length } = React.useContext(OTPInputContext);
  const innerRef = React.useRef<HTMLInputElement | null>(null);
  const [computedLabel, setComputedLabel] = React.useState<string | undefined>(
    undefined,
  );
  const setRefs = React.useCallback(
    (node: HTMLInputElement | null) => {
      innerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
  React.useEffect(() => {
    if (ariaLabel) return;
    const node = innerRef.current;
    if (!node) return;
    const root = node.closest('[data-component-item="otp-input"]');
    if (!root) return;
    const slots = Array.from(
      root.querySelectorAll('[data-component-item="otp-input-slot"]'),
    );
    const index = slots.indexOf(node);
    if (index > 0) {
      node.setAttribute("data-1p-ignore", "");
      node.setAttribute("data-bwignore", "");
      node.setAttribute("data-lpignore", "true");
      node.setAttribute("data-protonpass-ignore", "true");
    }
    setComputedLabel(
      index > 0 ? `Character ${index + 1} of ${slots.length}` : undefined,
    );
  }, [ariaLabel, length]);
  return (
    <OTPField.Input
      ref={setRefs}
      data-component-item="otp-input-slot"
      aria-label={ariaLabel ?? computedLabel}
      className={cn(slotClass, className)}
      {...props}
    />
  );
});

function OTPInputSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-component-item="otp-input-separator"
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center text-icon-main-weak select-none [&_svg]:size-4",
        className,
      )}
      {...props}
    >
      <MinusIcon />
    </div>
  );
}

const OTPInputNamespace = Object.assign(OTPInput, {
  Root: OTPInput,
  Description: OTPInputDescription,
  Error: OTPInputError,
  Group: OTPInputGroup,
  Header: OTPInputHeader,
  Label: OTPInputLabel,
  Separator: OTPInputSeparator,
  Slot: OTPInputSlot,
})

export {
  OTPInputNamespace as OTPInput,
  OTPInputDescription,
  OTPInputError,
  OTPInputGroup,
  OTPInputHeader,
  OTPInputLabel,
  OTPInputOptional,
  OTPInputSeparator,
  OTPInputSlot,
};
