"use client"

import { Frame, FrameContent } from "@minthe/ui/frame"
import {
  Steps,
  StepsContent,
  StepsIndicator,
  StepsItem,
  StepsTitle,
} from "@minthe/ui/steps"

const STEPS = ["Install the CLI", "Create a project", "Deploy"]

export function FrameMixedContentDemo() {
  return (
    <Frame className="w-full max-w-120">
      <FrameContent>
        <p>Publish your first page in three steps.</p>
        <Steps>
          {STEPS.map((step) => (
            <StepsItem key={step}>
              <StepsIndicator />
              <StepsContent>
                <StepsTitle>{step}</StepsTitle>
              </StepsContent>
            </StepsItem>
          ))}
        </Steps>
      </FrameContent>
    </Frame>
  )
}
