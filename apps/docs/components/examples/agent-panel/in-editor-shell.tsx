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
    content: "Select a paragraph and ask me to rewrite it for clarity.",
  },
]

export function AgentPanelInEditorShellDemo() {
  const [open, setOpen] = React.useState(true)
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
          content: `Suggested revision for: ${text}`,
        },
      ])
      setPending(false)
    }, 500)
  }

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <EditorShell
        className="h-[520px] w-full"
        defaultTitle="Installation"
        showTrialBar={false}
        onAskAgent={() => setOpen(true)}
        sidebarProps={{ defaultOpen: false }}
        agentPanel={
          open ? (
            <AgentPanel
              title="Writing agent"
              messages={messages}
              pending={pending}
              onSend={send}
              onClose={() => setOpen(false)}
            />
          ) : null
        }
        body={
          <p className="text-body text-muted-foreground">
            Close the agent panel to free up canvas width, then press Ask agent
            in the top bar to bring it back.
          </p>
        }
      />
    </div>
  )
}
