"use client"

import {
  ConditionalContent,
  ConditionalContentContent,
  ConditionalContentHeader,
  ConditionalContentTitle,
} from "@minthe/ui/conditional-content"

export function ConditionalContentMarkdownDemo() {
  return (
    <div className="folium w-full max-w-120">
      <ConditionalContent aria-labelledby="agents">
        <ConditionalContentHeader>
          <ConditionalContentTitle id="agents">Agents</ConditionalContentTitle>
        </ConditionalContentHeader>
        <ConditionalContentContent data-folium-flow="">
          <p>To publish, run:</p>
          <pre>
            <code>mint deploy</code>
          </pre>
        </ConditionalContentContent>
      </ConditionalContent>
    </div>
  )
}
