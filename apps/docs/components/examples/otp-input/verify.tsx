"use client"

import { Button } from "@minthe/ui/button"
import { OTPInput, OTPInputDescription, OTPInputError, OTPInputGroup, OTPInputHeader, OTPInputLabel, OTPInputSeparator, OTPInputSlot } from "@minthe/ui/otp-input"
import { useEffect, useRef, useState } from "react"

const CODE = "123456"
const VERIFY_DELAY = 800

type Status = "idle" | "verifying" | "accepted" | "rejected"

export function OTPInputVerifyDemo() {
  const [value, setValue] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const root = useRef<HTMLFieldSetElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(null)

  useEffect(
    () => () => {
      if (timer.current !== null) {
        clearTimeout(timer.current)
      }
    },
    []
  )

  const verify = (code: string) => {
    setStatus("verifying")
    timer.current = setTimeout(() => {
      if (code === CODE) {
        setStatus("accepted")
        return
      }
      setStatus("rejected")
      setValue("")
      root.current?.querySelector("input")?.focus()
    }, VERIFY_DELAY)
  }

  return (
    <form
      className="flex w-fit flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        verify(value)
      }}
    >
      <OTPInput
        invalid={status === "rejected"}
        length={6}
        name="code"
        onValueChange={(next) => {
          setValue(next)
          if (status === "rejected") {
            setStatus("idle")
          }
        }}
        onValueComplete={verify}
        readOnly={status === "verifying" || status === "accepted"}
        ref={root}
        value={value}
      >
        <OTPInputHeader>
          <OTPInputLabel>Verification code</OTPInputLabel>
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
          {status === "accepted"
            ? "Code accepted."
            : "Enter the code we emailed you."}
        </OTPInputDescription>
        {status === "rejected" ? (
          <OTPInputError match>That code is wrong. Try again.</OTPInputError>
        ) : null}
      </OTPInput>
      <Button
        disabled={value.length < 6}
        loading={status === "verifying"}
        size="base"
        type="submit"
        variant="primary"
      >
        Verify
      </Button>
    </form>
  )
}
