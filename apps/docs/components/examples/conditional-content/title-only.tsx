"use client"

import { ConditionalContent } from "@minthe-ui/ui/conditional-content";

const TitleOnlyExample = () => (
  <ConditionalContent.Root
    aria-labelledby="admins"
    className="w-full max-w-120"
  >
    <ConditionalContent.Header>
      <ConditionalContent.Title id="admins">Admins</ConditionalContent.Title>
    </ConditionalContent.Header>
    <ConditionalContent.Content>
      Download invoices from the Billing page.
    </ConditionalContent.Content>
  </ConditionalContent.Root>
);

export default TitleOnlyExample;
