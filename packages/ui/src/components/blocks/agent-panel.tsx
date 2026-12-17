"use client"

import * as React from "react"
import {
  ArrowUp,
  Paperclip,
  Plus,
  Sparkles,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/cn"

export type AgentMessage = {
  id: string
  role: "user" | "assistant"
  content: React.ReactNode
  time?: string
}

export type AgentPanelProps = {
  title?: string
  messages?: AgentMessage[]
  inputValue?: string
  defaultInputValue?: string
  onInputChange?: (value: string) => void
  onSend?: (message: string) => void
  pending?: boolean
  onNewChat?: () => void
  onClose?: () => void
  onAttach?: () => void
  attachments?: React.ReactNode
  placeholder?: string
  emptyTitle?: string
  emptyDescription?: string
  submitLabel?: string
  attachLabel?: string
  newChatLabel?: string
  closeLabel?: string
  ariaLabel?: string
  className?: string
}

function AgentPanel({
  title = "Agent",
  messages = [],
  inputValue,
  defaultInputValue = "",
  onInputChange,
  onSend,
  pending = false,
  onNewChat,
  onClose,
  onAttach,
  attachments,
  placeholder = "Ask the agent...",
  emptyTitle = "Start a conversation",
  emptyDescription = "Ask the agent to draft, edit, or review this page.",
  submitLabel = "Send message",
  attachLabel = "Attach file",
  newChatLabel = "New chat",
  closeLabel = "Close agent",
  ariaLabel = "Agent panel",
  className,
}: AgentPanelProps) {
  const [internalValue, setInternalValue] = React.useState(defaultInputValue)
  const value = inputValue ?? internalValue
  const listRef = React.useRef<HTMLDivElement>(null)

  const updateValue = (next: string) => {
    if (inputValue === undefined) setInternalValue(next)
    onInputChange?.(next)
  }

  const submit = () => {
    const text = value.trim()
    if (!text || pending) return
    onSend?.(text)
    if (inputValue === undefined) setInternalValue("")
  }

  React.useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages.length, pending])

  return (
    <aside
      data-slot="agent-panel"
      data-component="agent-panel"
      aria-label={ariaLabel}
      className={cn(
        "flex h-full min-h-0 w-96 shrink-0 flex-col border-l border-border bg-background text-foreground",
        className
      )}
    >
      <div
        data-slot="agent-header"
        className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3"
      >
        <Sparkles className="size-4 shrink-0 text-icon" aria-hidden="true" />
        <h2 className="min-w-0 flex-1 truncate text-label text-foreground">
          {title}
        </h2>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="small"
            shape="square"
            aria-label={newChatLabel}
            onClick={onNewChat}
          >
            <Plus />
          </Button>
          {onClose ? (
            <Button
              type="button"
              variant="ghost"
              size="small"
              shape="square"
              aria-label={closeLabel}
              onClick={onClose}
            >
              <X />
            </Button>
          ) : null}
        </div>
      </div>

      <div
        ref={listRef}
        data-slot="agent-messages"
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3"
      >
        {messages.length === 0 ? (
          <div
            data-slot="agent-empty"
            className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-icon">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-0.5">
              <p className="text-label text-foreground">{emptyTitle}</p>
              <p className="text-meta-sm text-muted-foreground">
                {emptyDescription}
              </p>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              data-slot="agent-message"
              data-role={message.role}
              className={cn(
                "max-w-[90%] rounded-lg px-3 py-2 text-body",
                message.role === "user"
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "mr-auto bg-muted text-foreground"
              )}
            >
              {message.content}
              {message.time ? (
                <span
                  className={cn(
                    "mt-1 block text-meta-sm",
                    message.role === "user"
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground"
                  )}
                >
                  {message.time}
                </span>
              ) : null}
            </div>
          ))
        )}
        {pending ? (
          <div
            data-slot="agent-typing"
            role="status"
            aria-label="Agent is thinking"
            className="flex items-center gap-1 self-start px-1 py-1 text-muted-foreground"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground" />
            <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:120ms]" />
            <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:240ms]" />
          </div>
        ) : null}
      </div>

      <form
        data-slot="agent-prompt"
        className="shrink-0 border-t border-border p-3"
        onSubmit={(event) => {
          event.preventDefault()
          submit()
        }}
      >
        <div className="rounded-lg border border-border bg-card p-2 shadow-weak">
          <Textarea
            value={value}
            onChange={(event) => updateValue(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault()
                submit()
              }
            }}
            placeholder={placeholder}
            aria-label={placeholder}
            disabled={pending}
            rows={2}
            className="min-h-12 resize-none border-0 bg-transparent p-0 shadow-none focus-visible:shadow-none"
          />
          <div className="mt-2 flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="small"
              shape="square"
              aria-label={attachLabel}
              disabled={pending || !onAttach}
              onClick={onAttach}
            >
              <Paperclip />
            </Button>
            {attachments ? (
              <div className="flex min-w-0 items-center gap-1 text-meta-sm text-muted-foreground">
                {attachments}
              </div>
            ) : null}
            <span className="ml-auto truncate text-meta-sm text-muted-foreground">
              {pending ? "Thinking..." : "Enter to send"}
            </span>
            <Button
              type="submit"
              variant="primary"
              size="small"
              shape="square"
              aria-label={submitLabel}
              disabled={pending || !value.trim()}
            >
              <ArrowUp />
            </Button>
          </div>
        </div>
      </form>
    </aside>
  )
}

export { AgentPanel }
