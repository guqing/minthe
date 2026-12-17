"use client"

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@minthe/ui/accordion"

export function AccordionSettingsGroupsDemo() {
  return (
    <Accordion
      multiple
      defaultValue={["workspace", "billing"]}
      className="w-full max-w-xl"
    >
      <AccordionItem value="workspace">
        <AccordionHeader>
          <AccordionTrigger>Workspace settings</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Control the workspace name, default role, and invite policy.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionHeader>
          <AccordionTrigger>Billing settings</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Manage the payment method, billing email, and tax details.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="integrations">
        <AccordionHeader>
          <AccordionTrigger>Integration settings</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Connect repositories, CI providers, and notification channels.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
