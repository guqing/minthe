"use client"

import * as React from "react"
import {
  AgentPanel,
  type AgentMessage,
} from "@minthe/ui/blocks/agent-panel"

const initialMessages: AgentMessage[] = [
  {
    id: "assistant-1",
    role: "assistant",
    content: "Share a draft and I will suggest headings and examples.",
  },
]

export function AgentPanelControlledDemo() {
  const [value, setValue] = React.useState("Add a quickstart section")
  const [messages, setMessages] =
    React.useState<AgentMessage[]>(initialMessages)
  const [attachment, setAttachment] = React.useState<string | null>(null)
  const [lastSent, setLastSent] = React.useState("None")

  return (
    <div className="flex w-full max-w-[384px] flex-col gap-2">
      <div className="h-[460px] w-full overflow-hidden rounded-lg border border-border">
        <AgentPanel
          messages={messages}
          inputValue={value}
          onInputChange={setValue}
          attachments={attachment ?? undefined}
          onSend={(text) => {
            setMessages((current) => [
              ...current,
              { id: `sent-${current.length + 1}`, role: "user", content: text },
            ])
            setLastSent(text)
            setValue("")
          }}
          onAttach={() => {
            setAttachment("outline.md")
            setLastSent("Attached outline.md")
          }}
        />
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-meta-sm">
        <dt className="text-muted-foreground">Draft</dt>
        <dd className="truncate text-foreground">{value || "(empty)"}</dd>
        <dt className="text-muted-foreground">Last sent</dt>
        <dd className="truncate text-foreground">{lastSent}</dd>
      </dl>
    </div>
  )
}
