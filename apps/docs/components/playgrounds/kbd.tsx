"use client"

import { Kbd } from "@minthe/ui/kbd"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Kbd } from "@minthe/ui/kbd";

const KbdHero = () => (
  <dl className="flex w-full max-w-90 flex-col divide-y divide-stroke-main-base rounded-box-6 bg-surface-main-surface-0 text-15-regular text-text-main-base shadow-weak forced-colors:border">
    <div className="flex items-center justify-between gap-4 px-4 py-2.5">
      <dt>Search</dt>
      <dd>
        <Kbd meta>K</Kbd>
      </dd>
    </div>
    <div className="flex items-center justify-between gap-4 px-4 py-2.5">
      <dt>Focus the search field</dt>
      <dd>
        <Kbd>/</Kbd>
      </dd>
    </div>
    <div className="flex items-center justify-between gap-4 px-4 py-2.5">
      <dt>New page</dt>
      <dd>
        <Kbd meta shift>
          N
        </Kbd>
      </dd>
    </div>
    <div className="flex items-center justify-between gap-4 px-4 py-2.5">
      <dt>Go to dashboard</dt>
      <dd className="flex items-center gap-1.5">
        <Kbd>G</Kbd>
        <span className="text-13-regular text-text-main-weak">then</span>
        <Kbd>D</Kbd>
      </dd>
    </div>
    <div className="flex items-center justify-between gap-4 px-4 py-2.5">
      <dt>Close the panel</dt>
      <dd>
        <Kbd esc />
      </dd>
    </div>
  </dl>
);

export default KbdHero;`

export function KbdPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Kbd playground preview"
      language="tsx"
      code={code}
      preview={
        <dl className="flex w-full max-w-90 flex-col divide-y divide-stroke-main-base rounded-box-6 bg-surface-main-surface-0 text-15-regular text-text-main-base shadow-weak forced-colors:border">
          <div className="flex items-center justify-between gap-4 px-4 py-2.5">
            <dt>Search</dt>
            <dd>
              <Kbd meta>K</Kbd>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-2.5">
            <dt>Focus the search field</dt>
            <dd>
              <Kbd>/</Kbd>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-2.5">
            <dt>New page</dt>
            <dd>
              <Kbd meta shift>
                N
              </Kbd>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-2.5">
            <dt>Go to dashboard</dt>
            <dd className="flex items-center gap-1.5">
              <Kbd>G</Kbd>
              <span className="text-13-regular text-text-main-weak">then</span>
              <Kbd>D</Kbd>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-2.5">
            <dt>Close the panel</dt>
            <dd>
              <Kbd esc />
            </dd>
          </div>
        </dl>
      }
    />
  )
}
