"use client"

import { useState } from "react"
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

const Eye = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M14.51 7.7C11.29 1.66 4.71 1.65 1.49 7.7a.64.64 0 0 0 0 .6c3.23 6.04 9.8 6.05 13.02 0a.64.64 0 0 0 0-.6Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M10.17 8a2.17 2.17 0 1 1-4.34 0 2.17 2.17 0 0 1 4.34 0Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
)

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
            <Eye />
          </InputAction>
        </InputSuffix>
      </InputGroup>
      <InputDescription>At least 12 characters.</InputDescription>
    </InputRoot>
  )
}
