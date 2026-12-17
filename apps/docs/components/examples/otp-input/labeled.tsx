import { OTPInput, OTPInputDescription, OTPInputGroup, OTPInputHeader, OTPInputLabel, OTPInputSeparator, OTPInputSlot } from "@minthe/ui/otp-input"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@minthe/ui/tooltip"

const SquareInfo = () => (
  <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
    <path
      clipRule="evenodd"
      d="M4.43649 2.5H15.5635C15.7781 2.49999 15.9752 2.49997 16.1399 2.51343C16.3175 2.52794 16.5118 2.56116 16.7037 2.65895C16.9781 2.79877 17.2012 3.02186 17.3411 3.29627C17.4388 3.48819 17.4721 3.6825 17.4866 3.86011C17.5 4.02484 17.5 4.22191 17.5 4.43648V15.5635C17.5 15.7781 17.5 15.9752 17.4866 16.1399C17.4721 16.3175 17.4388 16.5118 17.3411 16.7037C17.2012 16.9781 16.9781 17.2012 16.7037 17.3411C16.5118 17.4388 16.3175 17.4721 16.1399 17.4866C15.9752 17.5 15.7781 17.5 15.5635 17.5H4.43648C4.22191 17.5 4.02485 17.5 3.86011 17.4866C3.6825 17.4721 3.48819 17.4388 3.29627 17.3411C3.02186 17.2012 2.79877 16.9781 2.65895 16.7037C2.56116 16.5118 2.52794 16.3175 2.51343 16.1399C2.49997 15.9752 2.49999 15.7781 2.5 15.5636V4.43649C2.49999 4.22193 2.49997 4.02484 2.51343 3.86011C2.52794 3.6825 2.56116 3.48819 2.65895 3.29627C2.79877 3.02186 3.02186 2.79877 3.29627 2.65895C3.48819 2.56116 3.6825 2.52794 3.86011 2.51343C4.02484 2.49997 4.22193 2.49999 4.43649 2.5ZM8.33334 9.16667C8.33334 8.82149 8.61316 8.54167 8.95834 8.54167H10C10.3452 8.54167 10.625 8.82149 10.625 9.16667L10.625 13.5417C10.625 13.8868 10.3452 14.1667 10 14.1667C9.65483 14.1667 9.375 13.8868 9.375 13.5417L9.375 9.79167H8.95834C8.61316 9.79167 8.33334 9.51184 8.33334 9.16667ZM10 6.04167C9.65482 6.04167 9.375 6.32149 9.375 6.66667C9.375 7.01185 9.65482 7.29167 10 7.29167C10.3452 7.29167 10.625 7.01185 10.625 6.66667C10.625 6.32149 10.3452 6.04167 10 6.04167Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)

export function OTPInputLabeledDemo() {
  return (
    <OTPInput length={6} name="code">
      <OTPInputHeader>
        <OTPInputLabel>Verification code</OTPInputLabel>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger
              aria-label="Codes expire after 10 minutes"
              className="relative -m-1 inline-flex size-6 shrink-0 cursor-interactive touch-manipulation items-center justify-center p-1 outline-none before:pointer-events-none before:absolute before:inset-1 before:rounded-2 focus-visible:before:shadow-focus-ring"
              type="button"
            >
              <SquareInfo />
            </TooltipTrigger>
            <TooltipContent>Codes expire after 10 minutes</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </OTPInputHeader>
      <OTPInputGroup size="base">
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSeparator />
        <OTPInputSlot />
        <OTPInputSlot />
        <OTPInputSlot />
      </OTPInputGroup>
      <OTPInputDescription>
        Enter the 6-digit code we emailed you.
      </OTPInputDescription>
    </OTPInput>
  )
}
