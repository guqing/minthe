"use client"

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@minthe/ui/accordion"

export function AccordionDemo() {
  return (
    <Accordion defaultValue={["getting-started"]} className="w-full max-w-lg">
      <AccordionItem value="getting-started">
        <AccordionHeader>
          <AccordionTrigger>What is Minthe?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Minthe is the shadcn component library for the Mentha design system.
          Behavior comes from Base UI and styling comes from Mentha semantic
          tokens.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="installation">
        <AccordionHeader>
          <AccordionTrigger>How do I install a component?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Run the shadcn add command for the component slug, then import it from
          @minthe/ui.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="theming">
        <AccordionHeader>
          <AccordionTrigger>Can I customize the colors?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Override the semantic tokens in your theme stylesheet instead of
          restyling individual parts.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export function AccordionMultipleDemo() {
  return (
    <Accordion
      multiple
      defaultValue={["requests", "webhooks"]}
      className="w-full max-w-lg"
    >
      <AccordionItem value="requests">
        <AccordionHeader>
          <AccordionTrigger>Request limits</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Growth plans include 100,000 API requests per month.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="webhooks">
        <AccordionHeader>
          <AccordionTrigger>Webhook retries</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Failed deliveries are retried with exponential backoff for up to 24
          hours.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="disabled" disabled>
        <AccordionHeader>
          <AccordionTrigger>Disabled section</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>This section cannot be opened.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
