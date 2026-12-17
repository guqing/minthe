"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import { Prompt } from "@minthe/ui/prompt"

const PROMPTS = [
  "Summarize this changelog entry for a developer audience in three sentences.",
  "Turn this changelog entry into a migration checklist with clear steps.",
]

export function PromptCustomActionDemo() {
  const [index, setIndex] = useState(0)

  return (
    <div className="w-full max-w-xl">
      <Prompt
        title="Adapt the changelog entry"
        description="Use a custom action to swap between prompt variants."
        prompt={PROMPTS[index]}
        targets={["claude"]}
        actions={
          <Button
            variant="ghost"
            size="small"
            onClick={() => setIndex((value) => (value + 1) % PROMPTS.length)}
          >
            Swap prompt
          </Button>
        }
      />
    </div>
  )
}
