"use client"

import { Prompt } from "@minthe/ui/prompt"

export function PromptNoTargetsDemo() {
  return (
    <div className="w-full max-w-xl">
      <Prompt
        title="Tighten the release note"
        description="Copy-only prompt with no external launch targets."
        prompt="Shorten this release note to two sentences, keep the version number, and avoid marketing adjectives."
        targets={[]}
      />
    </div>
  )
}
