"use client";

import { Input } from "@minthe-ui/ui/input";
import { useState } from "react";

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
);

const PasswordExample = () => {
  const [visible, setVisible] = useState(false);

  return (
    <Input.Root className="w-full max-w-60" name="password">
      <Input.Header>
        <Input.Label>Password</Input.Label>
      </Input.Header>
      <Input.Group size="base">
        <Input.Control
          autoComplete="current-password"
          defaultValue="correct horse battery staple"
          type={visible ? "text" : "password"}
        />
        <Input.Suffix>
          <Input.Action
            aria-label="Show password"
            aria-pressed={visible}
            onClick={() => {
              setVisible((value) => !value);
            }}
          >
            <Eye />
          </Input.Action>
        </Input.Suffix>
      </Input.Group>
      <Input.Description>At least 12 characters.</Input.Description>
    </Input.Root>
  );
};

export default PasswordExample;