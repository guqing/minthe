"use client"

import { useEffect, useState } from "react"

export function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem("minthe-theme")
    const isDark = stored === "dark"
    document.documentElement.classList.toggle("dark", isDark)
    setDark(isDark)
  }, [])

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    window.localStorage.setItem("minthe-theme", next ? "dark" : "light")
  }

  return (
    <button
      type="button"
      aria-label="Switch theme"
      data-component-item="button"
      data-variant="ghost"
      onClick={toggle}
      className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-6 py-1 text-14-bold whitespace-nowrap text-text-main-base outline-hidden hover:bg-surface-hover-base focus-visible:shadow-weak-focus [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon-main-base"
    >
      {dark ? (
        <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
          <path
            clipRule="evenodd"
            d="M8 13.67C11.13 13.67 13.67 11.13 13.67 8C13.67 4.87 11.13 2.33 8 2.33V13.67ZM14.67 8C14.67 11.68 11.68 14.67 8 14.67C7.82 14.67 7.64 14.66 7.46 14.65C4.03 14.37 1.33 11.5 1.33 8C1.33 4.5 4.03 1.63 7.46 1.35C7.64 1.34 7.82 1.33 8 1.33C11.68 1.33 14.67 4.32 14.67 8Z"
            fill="currentColor"
            fillRule="evenodd"
          />
        </svg>
      ) : (
        <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
          <path
            clipRule="evenodd"
            d="M8 13.67C11.13 13.67 13.67 11.13 13.67 8C13.67 4.87 11.13 2.33 8 2.33V13.67ZM14.67 8C14.67 11.68 11.68 14.67 8 14.67C7.82 14.67 7.64 14.66 7.46 14.65C4.03 14.37 1.33 11.5 1.33 8C1.33 4.5 4.03 1.63 7.46 1.35C7.64 1.34 7.82 1.33 8 1.33C11.68 1.33 14.67 4.32 14.67 8Z"
            fill="currentColor"
            fillRule="evenodd"
            transform="rotate(180 8 8)"
          />
        </svg>
      )}
    </button>
  )
}
