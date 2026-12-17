"use client";

import { Quote } from "@minthe/ui/quote";

const ParagraphsExample = () => (
  <Quote.Root className="w-full max-w-120" variant="card">
    <Quote.Text cite="https://mintlify.com/blog/docs-as-product">
      <p>Treat your docs as a product.</p>
      <p>Measure who reads them and where they stop.</p>
    </Quote.Text>
    <Quote.Attribution>
      <cite>Docs as a product</cite>, Mintlify blog
    </Quote.Attribution>
  </Quote.Root>
);

export default ParagraphsExample;