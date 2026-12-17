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

export function StepsTimelineDemo() {
  return (
    <div className="w-full max-w-xl">
      <Steps variant="timeline">
        <StepsItem status="complete">
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>Install</StepsTitle>
            <StepsDescription>Add @minthe/ui to your project.</StepsDescription>
          </StepsContent>
        </StepsItem>
        <StepsItem status="current">
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>Configure</StepsTitle>
            <StepsDescription>Import the theme tokens once.</StepsDescription>
          </StepsContent>
        </StepsItem>
        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>Build</StepsTitle>
            <StepsDescription>Compose pages from the registry.</StepsDescription>
          </StepsContent>
        </StepsItem>
      </Steps>
    </div>
  )
}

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
        {STEPS.map((step, index) => (
          <StepsItem key={step.title} status={statusFor(index, current)}>
            <StepsIndicator />
            <StepsContent>
              <StepsTitle>{step.title}</StepsTitle>
              <StepsDescription>{step.description}</StepsDescription>
            </StepsContent>
          </StepsItem>
        ))}
      </Steps>
      <div className="flex gap-2">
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
      </div>
    </div>
  )
}
