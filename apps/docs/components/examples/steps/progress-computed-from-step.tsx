"use client"

import { useState } from "react"
import { Button } from "@minthe/ui/button"
import {
  Steps,
  StepsContent,
  StepsDescription,
  StepsIndicator,
  StepsItem,
  StepsTitle,
} from "@minthe/ui/steps"

const TASKS = [
  {
    title: "Write the migration note",
    description: "Summarize removed props for v2 readers.",
  },
  {
    title: "Update code samples",
    description: "Replace legacy props in every snippet.",
  },
  {
    title: "Run the docs build",
    description: "Confirm no broken links or missing demos.",
  },
  {
    title: "Publish",
    description: "Tag the release once checks pass.",
  },
]

export function StepsProgressComputedFromStepDemo() {
  const [completed, setCompleted] = useState<number[]>([0])
  const current = TASKS.findIndex((_, index) => !completed.includes(index))
  const doneCount = completed.length

  function toggle(index: number) {
    setCompleted((value) =>
      value.includes(index)
        ? value.filter((item) => item !== index)
        : [...value, index]
    )
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Steps variant="timeline">
        {TASKS.map((task, index) => {
          const status = completed.includes(index)
            ? "complete"
            : index === current
              ? "current"
              : "pending"
          return (
            <StepsItem
              key={task.title}
              status={status}
              aria-current={status === "current" ? "step" : undefined}
            >
              <StepsIndicator />
              <StepsContent>
                <StepsTitle>{task.title}</StepsTitle>
                <StepsDescription>{task.description}</StepsDescription>
                <Button
                  variant="secondary"
                  size="small"
                  className="mt-1 w-fit"
                  onClick={() => toggle(index)}
                >
                  {status === "complete" ? "Reopen" : "Mark done"}
                </Button>
              </StepsContent>
            </StepsItem>
          )
        })}
      </Steps>
      <p className="text-meta-sm text-muted-foreground">
        {doneCount} of {TASKS.length} tasks done
      </p>
    </div>
  )
}
