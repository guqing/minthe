"use client"

import { Prompt } from "@minthe/ui/prompt"

export function PromptTargetsDemo() {
  return (
    <div className="w-full max-w-xl">
      <Prompt
        title="Plan a refactor"
        description="Expose only ChatGPT and Cursor for this workflow."
        prompt="Outline a safe refactor plan for this component: list the files to change, keep behavior identical, and call out regression risks."
        targets={["chatgpt", "cursor"]}
      />
    </div>
  )
}
