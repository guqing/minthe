"use client";

import { Button } from "@minthe-ui/ui/button";
import { OTPInput } from "@minthe-ui/ui/otp-input";
import { useEffect, useRef, useState } from "react";

const CODE = "123456";
const VERIFY_DELAY = 800;

type Status = "idle" | "verifying" | "accepted" | "rejected";

const VerifyExample = () => {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const root = useRef<HTMLFieldSetElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) {
        clearTimeout(timer.current);
      }
    },
    []
  );

  const verify = (code: string) => {
    setStatus("verifying");
    timer.current = setTimeout(() => {
      if (code === CODE) {
        setStatus("accepted");
        return;
      }
      setStatus("rejected");
      setValue("");
      root.current?.querySelector("input")?.focus();
    }, VERIFY_DELAY);
  };

  return (
    <form
      className="flex w-fit flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        verify(value);
      }}
    >
      <OTPInput.Root
        invalid={status === "rejected"}
        length={6}
        name="code"
        onValueChange={(next) => {
          setValue(next);
          if (status === "rejected") {
            setStatus("idle");
          }
        }}
        onValueComplete={verify}
        readOnly={status === "verifying" || status === "accepted"}
        ref={root}
        value={value}
      >
        <OTPInput.Header>
          <OTPInput.Label>Verification code</OTPInput.Label>
        </OTPInput.Header>
        <OTPInput.Group size="base">
          <OTPInput.Slot />
          <OTPInput.Slot />
          <OTPInput.Slot />
          <OTPInput.Separator />
          <OTPInput.Slot />
          <OTPInput.Slot />
          <OTPInput.Slot />
        </OTPInput.Group>
        <OTPInput.Description>
          {status === "accepted"
            ? "Code accepted."
            : "Enter the code we emailed you."}
        </OTPInput.Description>
        {status === "rejected" ? (
          <OTPInput.Error match>That code is wrong. Try again.</OTPInput.Error>
        ) : null}
      </OTPInput.Root>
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
  );
};

export default VerifyExample;