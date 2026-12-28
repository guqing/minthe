"use client"

import { Spinner } from "@minthe-ui/ui/spinner"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Spinner } from "@minthe-ui/ui/spinner";

const SpinnerHero = () => (
  <div className="flex h-30 w-full max-w-80 items-center justify-center gap-2 rounded-10 bg-surface-main-surface-1 text-14-regular text-text-main-weak shadow-weak forced-colors:border">
    <Spinner />
    Loading analytics…
  </div>
);

export default SpinnerHero;`

export function SpinnerPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Spinner demo"
      language="tsx"
      code={code}
      preview={
        <div className="flex h-30 w-full max-w-80 items-center justify-center gap-2 rounded-10 bg-surface-main-surface-1 text-14-regular text-text-main-weak shadow-weak forced-colors:border">
          <Spinner />
          Loading analytics…
        </div>
      }
    />
  )
}
