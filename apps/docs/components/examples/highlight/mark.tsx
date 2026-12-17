"use client"

import { Highlight } from "@minthe/ui/highlight"

export function HighlightMarkDemo() {
  return (
    <div className="folium max-w-120">
      <p>
        The{" "}
        <Highlight background="plum" render={<mark />}>
          rate limit
        </Highlight>{" "}
        resets every minute. Requests over the{" "}
        <Highlight background="plum" render={<mark />}>
          rate limit
        </Highlight>{" "}
        return a 429.
      </p>
    </div>
  )
}
