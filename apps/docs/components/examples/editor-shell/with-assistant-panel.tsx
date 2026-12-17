"use client"

import * as React from "react"
import { EditorShell } from "@minthe/ui/blocks/editor-shell"
import {
  AgentPanel,
  type AgentMessage,
} from "@minthe/ui/blocks/agent-panel"

const initialMessages: AgentMessage[] = [
  {
    id: "assistant-1",
    role: "assistant",
    content: "Ask me to tighten a section or draft a callout.",
  },
]

export function EditorShellWithAssistantPanelDemo() {
  const [agentOpen, setAgentOpen] = React.useState(true)
  const [messages, setMessages] =
    React.useState<AgentMessage[]>(initialMessages)
  const [pending, setPending] = React.useState(false)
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
          content: `Draft for: ${text}`,
        },
      ])
      setPending(false)
    }, 500)
  }

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <EditorShell
        className="h-[520px] w-full"
        defaultTitle="Getting Started"
        showTrialBar={false}
        onAskAgent={() => setAgentOpen(true)}
        sidebarProps={{ defaultOpen: false }}
        agentPanel={
          agentOpen ? (
            <AgentPanel
              messages={messages}
              pending={pending}
              onSend={send}
              onClose={() => setAgentOpen(false)}
            />
          ) : null
        }
        body={
          <p className="text-body text-muted-foreground">
            The assistant panel docks on the right side of the canvas. Close
            it, then use Ask agent in the top bar to reopen it.
          </p>
        }
      />
    </div>
  )
}
