"use client"

import * as React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionTrigger,
} from "@minthe/ui/accordion"

export function AccordionControlledDemo() {
  const [openItems, setOpenItems] = React.useState<string[]>(["installation"])

  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      <Accordion
        multiple
        value={openItems}
        onValueChange={(value) => setOpenItems(value as string[])}
      >
        <AccordionItem value="installation">
          <AccordionHeader>
            <AccordionTrigger>Installation</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            Install the package with the registry CLI.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="usage">
          <AccordionHeader>
            <AccordionTrigger>Usage</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            Import parts from @minthe/ui and compose them in your page.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="migration">
          <AccordionHeader>
            <AccordionTrigger>Migration</AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            Replace legacy Radix imports with the Minthe flat exports.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <p className="text-meta-sm text-muted-foreground">
        Open sections:{" "}
        {openItems.length > 0 ? openItems.join(", ") : "None"}
      </p>
    </div>
  )
}
