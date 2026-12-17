"use client"

import { Prompt } from "@minthe/ui/prompt"

const promptText =
  "Read the attached documentation page and rewrite the opening paragraph so it is concise, concrete, and written for a developer audience. Keep the existing headings and list three follow-up edits."

export function PromptDefaultDemo() {
  return (
    <div className="w-full max-w-xl">
      <Prompt
        title="Rewrite the intro paragraph"
        description="Clamps long prompts to four lines and keeps the full text for copy and launch."
        prompt={promptText}
      />
    </div>
  )
}
