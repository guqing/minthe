"use client"

import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@minthe/ui/accordion"

export function AccordionDefaultDemo() {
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
