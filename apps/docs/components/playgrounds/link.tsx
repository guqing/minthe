"use client"

import { Link } from "@minthe/ui/link"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Link } from "@minthe/ui/link";

<Link href="#domains">
  Custom domain setup guide
</Link>`

export function LinkPlayground() {
  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Link playground preview"
      code={code}
      preview={
        <div className="w-full max-w-48">
          <Link href="#domains">Custom domain setup guide</Link>
        </div>
      }
    />
  )
}
