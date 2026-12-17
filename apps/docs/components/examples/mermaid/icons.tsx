"use client"

const baseProps = {
  "aria-hidden": true,
  fill: "none",
  height: 16,
  viewBox: "0 0 16 16",
  width: 16,
} as const

export function ZoomInIcon() {
  return (
    <svg {...baseProps}>
      <path
        d="M10.75 10.75L13.33 13.33M10.75 10.75C11.63 9.88 12.17 8.67 12.17 7.33C12.17 4.66 10 2.5 7.33 2.5C4.66 2.5 2.5 4.66 2.5 7.33C2.5 10 4.66 12.17 7.33 12.17C8.67 12.17 9.88 11.63 10.75 10.75Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M7.33 5.17V9.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
      <path
        d="M9.5 7.33H5.17"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function ZoomOutIcon() {
  return (
    <svg {...baseProps}>
      <path
        d="M10.75 10.75L13.33 13.33M10.75 10.75C11.63 9.88 12.17 8.67 12.17 7.33C12.17 4.66 10 2.5 7.33 2.5C4.66 2.5 2.5 4.66 2.5 7.33C2.5 10 4.66 12.17 7.33 12.17C8.67 12.17 9.88 11.63 10.75 10.75Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M9.5 7.33H5.17"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function FullScreenIcon() {
  return (
    <svg {...baseProps}>
      <path
        d="M6.33 3.5L8 1.83L9.67 3.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M9.67 12.5L8 14.17L6.33 12.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M8 6.17V2.33"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M8 13.67V9.83"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M4.83 5.83H2.83C2.28 5.83 1.83 6.28 1.83 6.83V9.17C1.83 9.72 2.28 10.17 2.83 10.17H4.83"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M11.17 5.83H13.17C13.72 5.83 14.17 6.28 14.17 6.83V9.17C14.17 9.72 13.72 10.17 13.17 10.17H11.17"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg {...baseProps}>
      <path
        d="M4.17 4.17L8 8M8 8L11.83 11.83M8 8L11.83 4.17M8 8L4.17 11.83"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function MinusIcon() {
  return (
    <svg {...baseProps}>
      <path
        d="M4.5 8H11.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function PlusIcon() {
  return (
    <svg {...baseProps}>
      <path
        d="M8 3.5V8M8 8V12.5M8 8H3.5M8 8H12.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function ResetIcon() {
  return (
    <svg {...baseProps}>
      <path
        d="M4.33 3.33L1.9 5.76C1.77 5.89 1.77 6.11 1.9 6.24L4.33 8.67"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M2.67 6H12.83C13.57 6 14.17 6.6 14.17 7.33V10.83C14.17 11.57 13.57 12.17 12.83 12.17H7.83"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}
