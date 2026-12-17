"use client"

import * as React from "react"
import {
  AgentPanel,
  type AgentMessage,
} from "@minthe/ui/blocks/agent-panel"

export function AgentPanelEmptyDemo() {
  const [messages, setMessages] = React.useState<AgentMessage[]>([])
  const [status, setStatus] = React.useState("No messages yet")

  return (
    <div className="flex w-full max-w-[384px] flex-col gap-2">
      <div className="h-[440px] w-full overflow-hidden rounded-lg border border-border">
        <AgentPanel
          title="Assistant"
          messages={messages}
          onSend={(text) => {
            setMessages((current) => [
              ...current,
              {
                id: `user-${current.length + 1}`,
                role: "user",
                content: text,
              },
              {
                id: `assistant-${current.length + 2}`,
                role: "assistant",
                content: `I can help with "${text}".`,
              },
            ])
            setStatus(`Conversation started: ${text}`)
          }}
          onAttach={() => setStatus("Attach clicked")}
        />
      </div>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
