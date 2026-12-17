"use client"

import { AssistantConfigScreen } from "@minthe/ui/blocks/assistant-config-screen"

export function AssistantConfigScreenDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <AssistantConfigScreen />
    </div>
  )
}

export function AssistantConfigPreviewDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <AssistantConfigScreen
        defaultSearchDomains
        defaultDomains={["docs.example.com"]}
        defaultStarterQuestions={["How do I get started?"]}
      />
    </div>
  )
}
