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
import type { StepStatus } from "@minthe/ui/steps"

const SETUP_STEPS = [
  { title: "Connect the repository", description: "Link your Git remote." },
  { title: "Set the theme", description: "Pick brand and surface tokens." },
  { title: "Publish", description: "Start the first deployment." },
]

function statusFor(index: number, current: number): StepStatus {
  if (index < current) return "complete"
  if (index === current) return "current"
  return "pending"
}

export function StepsProgressComputedFromStepDemo() {
  const [current, setCurrent] = useState(0)
  const complete = SETUP_STEPS.filter(
    (_, index) => index < current
  ).length

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Steps variant="divided">
        {SETUP_STEPS.map((step, index) => {
          const status = statusFor(index, current)
          return (
            <StepsItem
              key={step.title}
              status={status}
              aria-current={status === "current" ? "step" : undefined}
            >
              <StepsIndicator />
              <StepsContent>
                <StepsTitle>{step.title}</StepsTitle>
                <StepsDescription>{step.description}</StepsDescription>
              </StepsContent>
            </StepsItem>
          )
        })}
      </Steps>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="small"
          disabled={current === 0}
          onClick={() => setCurrent((value) => Math.max(0, value - 1))}
        >
          Back
        </Button>
        <Button
          variant="primary"
          size="small"
          disabled={current === SETUP_STEPS.length - 1}
          onClick={() =>
            setCurrent((value) =>
              Math.min(SETUP_STEPS.length - 1, value + 1)
            )
          }
        >
          Advance
        </Button>
        <span className="text-meta-sm text-muted-foreground">
          {complete} of {SETUP_STEPS.length} complete
        </span>
      </div>
    </div>
  )
}
