"use client"

import { Button } from "@minthe/ui/button"
import { Frame, FrameCaption, FrameContent } from "@minthe/ui/frame"
import { Input } from "@minthe/ui/input"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Button } from "@minthe/ui/button";
import { Frame, FrameCaption, FrameContent } from "@minthe/ui/frame";
import { Input } from "@minthe/ui/input";

<Frame className="w-full max-w-120">
  <FrameContent>
    <div className="flex items-end gap-2 py-3 sm:px-6">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <label
          className="text-13-bold text-text-main-strong"
          htmlFor="frame-email"
        >
          Invite a teammate
        </label>
        <Input
          autoComplete="email"
          id="frame-email"
          name="email"
          placeholder="name@acme.com"
          type="email"
        />
      </div>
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
      language="tsx"
      code={code}
      preview={
        <Frame className="w-full max-w-120">
          <FrameContent>
            <div className="flex items-end gap-2 py-3 sm:px-6">
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <label
                  className="text-13-bold text-text-main-strong"
                  htmlFor="frame-email"
                >
                  Invite a teammate
                </label>
                <Input
                  autoComplete="email"
                  id="frame-email"
                  name="email"
                  placeholder="name@acme.com"
                  type="email"
                />
              </div>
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
