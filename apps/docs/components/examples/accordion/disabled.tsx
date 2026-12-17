"use client"

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@minthe/ui/accordion"

export function AccordionDisabledDemo() {
  return (
    <Accordion disabled className="w-full max-w-lg">
      <AccordionItem value="billing">
        <AccordionHeader>
          <AccordionTrigger>Billing contact</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Only workspace admins can change the billing contact.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="invoices">
        <AccordionHeader>
          <AccordionTrigger>Invoice history</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Invoices are available once the plan is upgraded.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
