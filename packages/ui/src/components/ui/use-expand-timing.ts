"use client"

import * as React from "react"

const observedAttributes = [
  "style",
  "data-open",
  "data-closed",
  "data-starting-style",
  "data-ending-style",
]

function computeExpandTiming(
  height: number,
  viewportHeight: number,
  closing: boolean
) {
  const base = Math.min(
    320,
    Math.max(
      150,
      100 + 8 * Math.sqrt(Math.max(0, Math.min(height, viewportHeight)))
    )
  )
  if (!closing) {
    return { duration: Math.round(base), fade: 120 }
  }
  const duration = Math.round(0.75 * base)
  return { duration, fade: Math.round(Math.min(100, duration / 2)) }
}

function setVar(element: HTMLElement, name: string, value: string) {
  if (element.style.getPropertyValue(name) !== value) {
    element.style.setProperty(name, value)
  }
}

function observeExpandTiming(element: HTMLElement, heightVar: string) {
  let wasNearTop = false
  const read = () => {
    const raw = element.style.getPropertyValue(heightVar)
    const height = raw.endsWith("px") ? Number(raw.slice(0, -2)) : Number.NaN
    if (!Number.isFinite(height)) return
    const closing =
      element.hasAttribute("data-ending-style") ||
      !element.hasAttribute("data-open")
    const viewport = window.innerHeight
    const nearTop = closing && element.getBoundingClientRect().top < 0
    const timing = computeExpandTiming(height, viewport, closing)
    setVar(element, "--expand-cap", `${viewport}px`)
    setVar(element, "--expand-duration", `${nearTop ? 0 : timing.duration}ms`)
    setVar(element, "--expand-fade", `${nearTop ? 0 : timing.fade}ms`)
    if (nearTop && !wasNearTop) {
      const labelledBy = element.getAttribute("aria-labelledby")
      const trigger =
        (labelledBy
          ? document.querySelector<HTMLElement>(
              `#${CSS.escape(labelledBy)}`
            )
          : null) ??
        (element.id
          ? document.querySelector<HTMLElement>(
              `[aria-controls="${CSS.escape(element.id)}"]`
            )
          : null)
      requestAnimationFrame(() => {
        if (
          trigger?.isConnected &&
          trigger.getBoundingClientRect().top < 0
        ) {
          trigger.scrollIntoView({ behavior: "instant", block: "nearest" })
        }
      })
    }
    wasNearTop = nearTop
  }

  read()
  if (typeof MutationObserver === "undefined") {
    return () => {}
  }
  const observer = new MutationObserver(read)
  observer.observe(element, {
    attributes: true,
    attributeFilter: observedAttributes,
  })
  return () => observer.disconnect()
}

/**
 * Sizes the height-transition of an expandable panel from its measured
 * panel height, matching the reference site's timing curve.
 *
 * The panel keeps the existing CSS variable defaults until a height is
 * measured, so server-rendered markup and panels without the height
 * variable keep the 200ms fallback.
 */
export function useExpandTiming<T extends HTMLElement>(
  heightVar: string,
  forwardedRef?: React.Ref<T>
): React.RefCallback<T> {
  const cleanupRef = React.useRef<(() => void) | null>(null)

  React.useEffect(
    () => () => {
      cleanupRef.current?.()
      cleanupRef.current = null
    },
    []
  )

  return React.useCallback(
    (node: T | null) => {
      cleanupRef.current?.()
      cleanupRef.current = node ? observeExpandTiming(node, heightVar) : null

      if (typeof forwardedRef === "function") {
        forwardedRef(node)
      } else if (forwardedRef) {
        forwardedRef.current = node
      }
    },
    [forwardedRef, heightVar]
  )
}
