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

export function AgentPanelConversationDemo() {
  const [messages, setMessages] =
    React.useState<AgentMessage[]>(initialMessages)
  const [pending, setPending] = React.useState(false)
  const [attachment, setAttachment] = React.useState<string | null>(null)
  const [closed, setClosed] = React.useState(false)
  const [status, setStatus] = React.useState("Ready")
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
    setStatus(`Sent: ${text}`)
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
      setStatus("Reply received")
    }, 600)
  }

  if (closed) {
    return (
      <div className="flex flex-col items-start gap-2">
        <Button
          variant="secondary"
          size="base"
          onClick={() => {
            setClosed(false)
            setStatus("Panel reopened")
          }}
        >
          Reopen agent panel
        </Button>
        <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
      </div>
    )
  }

  return (
    <div className="flex w-full max-w-[384px] flex-col gap-2">
      <div className="h-[480px] w-full overflow-hidden rounded-lg border border-border">
        <AgentPanel
          messages={messages}
          pending={pending}
          attachments={attachment ?? undefined}
          onSend={send}
          onAttach={() => {
            setAttachment("intro-notes.md")
            setStatus("Attached intro-notes.md")
          }}
          onNewChat={() => {
            if (timer.current) window.clearTimeout(timer.current)
            setMessages([])
            setPending(false)
            setAttachment(null)
            setStatus("New chat started")
          }}
          onClose={() => {
            setClosed(true)
            setStatus("Panel closed")
          }}
        />
      </div>
      <p className="text-meta-sm text-muted-foreground">Status: {status}</p>
    </div>
  )
}
