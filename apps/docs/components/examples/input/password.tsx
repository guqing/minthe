"use client"

import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import {
  InputAction,
  InputControl,
  InputDescription,
  InputGroup,
  InputHeader,
  InputLabel,
  InputRoot,
  InputSuffix,
} from "@minthe/ui/input"

export function InputPasswordDemo() {
  const [visible, setVisible] = useState(false)

  return (
    <InputRoot className="w-full max-w-60" name="password">
      <InputHeader>
        <InputLabel>Password</InputLabel>
      </InputHeader>
      <InputGroup size="base">
        <InputControl
          autoComplete="current-password"
          defaultValue="correct horse battery staple"
          type={visible ? "text" : "password"}
        />
        <InputSuffix>
          <InputAction
            aria-label="Show password"
            aria-pressed={visible}
            onClick={() => {
              setVisible((value) => !value)
            }}
          >
            {visible ? (
              <EyeOff aria-hidden="true" />
            ) : (
              <Eye aria-hidden="true" />
            )}
          </InputAction>
        </InputSuffix>
      </InputGroup>
      <InputDescription>At least 12 characters.</InputDescription>
    </InputRoot>
  )
}
