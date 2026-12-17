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

const STEPS = [
  { title: "Install", description: "Add @minthe/ui to your project." },
  { title: "Configure", description: "Import the theme tokens once." },
  { title: "Build", description: "Compose pages from the registry." },
]

function statusFor(index: number, current: number): StepStatus {
  if (index < current) return "complete"
  if (index === current) return "current"
  return "pending"
}

export function StepsDividedDemo() {
  const [current, setCurrent] = useState(1)

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Steps variant="divided">
        {STEPS.map((step, index) => {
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
          disabled={current === STEPS.length - 1}
          onClick={() =>
            setCurrent((value) => Math.min(STEPS.length - 1, value + 1))
          }
        >
          Next step
        </Button>
        <span className="text-meta-sm text-muted-foreground">
          Step {current + 1} of {STEPS.length}
        </span>
      </div>
    </div>
  )
}
