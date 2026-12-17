"use client"

import { Prompt } from "@minthe/ui/prompt"

const promptText =
  "Read the attached documentation page and rewrite the opening paragraph so it is concise, concrete, and written for a developer audience. Keep the existing headings and list three follow-up edits."

export function PromptDefaultDemo() {
  return (
    <Prompt
      title="Rewrite the intro paragraph"
      description="Clamps long prompts to four lines and keeps the full text for copy and launch."
      prompt={promptText}
    />
  )
}

export function PromptTargetsDemo() {
  return (
    <Prompt
      title="Audit accessibility"
      description="Only show the destinations that fit your workflow."
      prompt="Review this component for keyboard traps, missing labels, and low-contrast states."
      targets={["claude", "chatgpt"]}
    />
  )
}
