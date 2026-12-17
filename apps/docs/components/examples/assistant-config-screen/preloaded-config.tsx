"use client"

import { AssistantConfigScreen } from "@minthe/ui/blocks/assistant-config-screen"

export function AssistantPreloadedConfigDemo() {
  return (
    <div className="h-[620px] overflow-hidden rounded-lg border border-border">
      <AssistantConfigScreen
        defaultSupportEmail="help@acme.com"
        defaultContactForm
        defaultSearchDomains
        defaultDomains={["docs.example.com", "help.example.com"]}
        defaultBotProtection="captcha"
        defaultStarterQuestions={[
          "How do I get started?",
          "Where can I find the API reference?",
        ]}
      />
    </div>
  )
}
