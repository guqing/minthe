"use client"

import {
  Steps,
  StepsContent,
  StepsDescription,
  StepsIndicator,
  StepsItem,
  StepsTitle,
} from "@minthe/ui/steps"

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
        <StepsItem status="current" aria-current="step">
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
