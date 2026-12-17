import * as React from "react"
import { cn } from "@/lib/cn"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      data-component-item="spinner"
      data-slot="spinner"
      fill="none"
      viewBox="0 0 16 16"
      className={cn(
        "size-4 shrink-0 text-icon-main-base forced-colors:[--spinner-arc:currentColor] forced-colors:[--spinner-track:GrayText]",
        className
      )}
      {...props}
    >
      <path
        className="stroke-(--spinner-track,var(--icon-main-weaker))"
        data-component-item="spinner-track"
        strokeWidth="1.5"
        d="M14.1667 7.99998C14.1667 11.4057 11.4058 14.1666 8.00001 14.1666C4.59425 14.1666 1.83334 11.4057 1.83334 7.99998C1.83334 4.59422 4.59425 1.83331 8.00001 1.83331C11.4058 1.83331 14.1667 4.59422 14.1667 7.99998Z"
      />
      <g className="origin-center animate-spinner-linear motion-reduce:animate-[spinner-linear_3s_linear_infinite]">
        <g className="origin-center animate-spinner-ease motion-reduce:animate-none">
          <circle
            className="animate-spinner-arc stroke-(--spinner-arc,currentColor) motion-reduce:animate-none"
            cx="8"
            cy="8"
            data-component-item="spinner-indicator"
            pathLength="100"
            r="6.16667"
            strokeDasharray="32 999"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </g>
      </g>
    </svg>
  )
}

const SpinnerNamespace = Object.assign(Spinner, {
  Root: Spinner,
})

export { SpinnerNamespace as Spinner }
