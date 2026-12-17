"use client"

import {
  Steps,
  StepsContent,
  StepsDescription,
  StepsItem,
  StepsMarker,
  StepsTitle,
} from "@minthe/ui/steps"

export function StepsDividedDemo() {
  return (
    <Steps background className="w-full max-w-80" variant="divided">
      <StepsItem>
        <StepsMarker />
        <StepsContent>
          <StepsTitle>Install the CLI</StepsTitle>
          <StepsDescription>Run npm i -g mint.</StepsDescription>
        </StepsContent>
      </StepsItem>
      <StepsItem>
        <StepsMarker />
        <StepsContent>
          <StepsTitle>Create a project</StepsTitle>
          <StepsDescription>Start from the template.</StepsDescription>
        </StepsContent>
      </StepsItem>
      <StepsItem>
        <StepsMarker />
        <StepsContent>
          <StepsTitle>Deploy</StepsTitle>
          <StepsDescription>Push to main to go live.</StepsDescription>
        </StepsContent>
      </StepsItem>
    </Steps>
  )
}
