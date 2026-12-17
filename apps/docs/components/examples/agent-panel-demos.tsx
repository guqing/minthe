"use client"

import * as React from "react"
import {
  AgentPanel,
  type AgentMessage,
} from "@minthe/ui/blocks/agent-panel"
import { Button } from "@minthe/ui/button"

const initialMessages: AgentMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content: "Tell me what page you want to improve, and I can draft a revision.",
  },
  {
    id: "user-1",
    role: "user",
    content: "Tighten the getting started intro.",
  },
]

export function AgentPanelDemo() {
  const [messages, setMessages] = React.useState<AgentMessage[]>(
    initialMessages
  )
  const [pending, setPending] = React.useState(false)
  const [attachments, setAttachments] = React.useState<string | null>(null)
  const [closed, setClosed] = React.useState(false)
  const timer = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const send = (text: string) => {
    setMessages((current) => [
      ...current,
      { id: `user-${current.length + 1}`, role: "user", content: text },
    ])
    setPending(true)
    timer.current = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${current.length + 1}`,
          role: "assistant",
          content: `Draft ready for: ${text}`,
        },
      ])
      setPending(false)
    }, 600)
  }

  if (closed) {
    return (
      <Button
        variant="secondary"
        size="base"
        onClick={() => setClosed(false)}
      >
        Reopen agent panel
      </Button>
    )
  }

  return (
    <div className="h-[520px] w-full max-w-md overflow-hidden rounded-lg border border-border">
      <AgentPanel
        className="w-full border-l-0"
        messages={messages}
        pending={pending}
        attachments={attachments ? `${attachments}` : undefined}
        onSend={send}
        onAttach={() => setAttachments("intro-notes.md")}
        onNewChat={() => {
          setMessages([])
          setPending(false)
        }}
        onClose={() => setClosed(true)}
      />
    </div>
  )
}

export function AgentPanelEmptyDemo() {
  return (
    <div className="h-[440px] w-full max-w-md overflow-hidden rounded-lg border border-border">
      <AgentPanel
        className="w-full border-l-0"
        title="Assistant"
        onAttach={() => undefined}
      />
    </div>
  )
}
