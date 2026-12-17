"use client"

import { Button } from "@minthe/ui/button"
import { Frame, FrameCaption, FrameContent } from "@minthe/ui/frame"
import { InputControl, InputGroup, InputHeader, InputLabel, InputRoot } from "@minthe/ui/input"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Button } from "@minthe/ui/button";
import { Frame, FrameCaption, FrameContent } from "@minthe/ui/frame";
import { InputControl, InputGroup, InputHeader, InputLabel, InputRoot } from "@minthe/ui/input";

<Frame className="w-full max-w-120">
  <FrameContent>
    <div className="flex items-end gap-2 py-3 sm:px-6">
      <InputRoot className="flex-1" name="email">
        <InputHeader>
          <InputLabel>Invite a teammate</InputLabel>
        </InputHeader>
        <InputGroup size="base">
          <InputControl
            autoComplete="email"
            placeholder="name@acme.com"
            type="email"
          />
        </InputGroup>
      </InputRoot>
      <Button size="base" variant="primary">
        Send invite
      </Button>
    </div>
  </FrameContent>
  <FrameCaption>
    The invite form on the Members settings page. Each address gets an email
    with a sign-up link.
  </FrameCaption>
</Frame>`

export function FramePlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Frame playground preview"
      language="tsx"
      code={code}
      preview={
        <Frame className="w-full max-w-120">
          <FrameContent>
            <div className="flex items-end gap-2 py-3 sm:px-6">
              <InputRoot className="flex-1" name="email">
                <InputHeader>
                  <InputLabel>Invite a teammate</InputLabel>
                </InputHeader>
                <InputGroup size="base">
                  <InputControl
                    autoComplete="email"
                    placeholder="name@acme.com"
                    type="email"
                  />
                </InputGroup>
              </InputRoot>
              <Button size="base" variant="primary">
                Send invite
              </Button>
            </div>
          </FrameContent>
          <FrameCaption>
            The invite form on the Members settings page. Each address gets an
            email with a sign-up link.
          </FrameCaption>
        </Frame>
      }
    />
  )
}
