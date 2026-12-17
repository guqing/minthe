"use client"

import { Prompt } from "@minthe/ui/prompt"

export function PromptSingleTargetDemo() {
  return (
    <div className="w-full max-w-xl">
      <Prompt
        title="Explain this failure in one paragraph"
        description="Only Claude is offered, and the long prompt is clamped to four lines."
        prompt="Read the build log attached below and explain the first failure in one paragraph for a frontend engineer. Name the file and line, describe what the code expected, and suggest the smallest change that fixes it without altering behavior. Do not list every warning; mention only the failure that stops the build. Finish with one sentence on how to verify the fix locally."
        targets={["claude"]}
      />
    </div>
  )
}
