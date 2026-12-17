"use client"

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@minthe/ui/accordion"

export function AccordionFaqSectionDemo() {
  return (
    <Accordion defaultValue={["pricing"]} className="w-full max-w-xl">
      <AccordionItem value="pricing">
        <AccordionHeader>
          <AccordionTrigger>How is usage counted?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Each successful API response counts as one request. Failed requests
          are not billed.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="migration">
        <AccordionHeader>
          <AccordionTrigger>Can I migrate an existing site?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Point the docs directory at your repository and run the import
          script. Redirects are preserved.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionHeader>
          <AccordionTrigger>What support is included?</AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          Every plan includes email support with a two-business-day response
          target.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
