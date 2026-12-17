"use client"

import {
  ConditionalContent,
  ConditionalContentContent,
  ConditionalContentDescription,
  ConditionalContentHeader,
  ConditionalContentTitle,
} from "@minthe/ui/conditional-content"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import {
  ConditionalContent,
  ConditionalContentContent,
  ConditionalContentDescription,
  ConditionalContentHeader,
  ConditionalContentTitle,
} from "@minthe/ui/conditional-content";

<ConditionalContent aria-labelledby="humans" className="w-full max-w-120">
  <ConditionalContentHeader>
    <ConditionalContentTitle id="humans">Humans</ConditionalContentTitle>
    <ConditionalContentDescription>
      Visible on the web, not in Markdown
    </ConditionalContentDescription>
  </ConditionalContentHeader>
  <ConditionalContentContent>
    Click Deploy in the dashboard to publish.
  </ConditionalContentContent>
</ConditionalContent>`

export function ConditionalContentPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Conditional content playground preview"
      language="tsx"
      code={code}
      preview={
        <ConditionalContent
          aria-labelledby="humans"
          className="w-full max-w-120"
        >
          <ConditionalContentHeader>
            <ConditionalContentTitle id="humans">Humans</ConditionalContentTitle>
            <ConditionalContentDescription>
              Visible on the web, not in Markdown
            </ConditionalContentDescription>
          </ConditionalContentHeader>
          <ConditionalContentContent>
            Click Deploy in the dashboard to publish.
          </ConditionalContentContent>
        </ConditionalContent>
      }
    />
  )
}
