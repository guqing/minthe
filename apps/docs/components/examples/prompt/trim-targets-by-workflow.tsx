"use client"

import { Prompt } from "@minthe/ui/prompt"

export function PromptTrimTargetsByWorkflowDemo() {
  return (
    <div className="w-full max-w-xl">
      <Prompt
        title="Audit accessibility"
        description="Only show the destinations that fit your workflow."
        prompt="Review this component for keyboard traps, missing labels, and low-contrast states."
        targets={["claude", "chatgpt"]}
      />
    </div>
  )
}
