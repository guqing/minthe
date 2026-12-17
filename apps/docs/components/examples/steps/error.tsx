"use client"

import {
  Steps,
  StepsContent,
  StepsDescription,
  StepsIndicator,
  StepsItem,
  StepsTitle,
} from "@minthe/ui/steps"

export function StepsErrorDemo() {
  return (
    <div className="w-full max-w-xl">
      <Steps variant="timeline">
        <StepsItem status="complete">
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>Build</StepsTitle>
            <StepsDescription>Compiled 42 pages without warnings.</StepsDescription>
          </StepsContent>
        </StepsItem>
        <StepsItem status="error">
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>Deploy</StepsTitle>
            <StepsDescription>
              The deployment failed while uploading static assets.
            </StepsDescription>
          </StepsContent>
        </StepsItem>
        <StepsItem>
          <StepsIndicator />
          <StepsContent>
            <StepsTitle>Verify</StepsTitle>
            <StepsDescription>Run smoke checks after deploy.</StepsDescription>
          </StepsContent>
        </StepsItem>
      </Steps>
    </div>
  )
}
