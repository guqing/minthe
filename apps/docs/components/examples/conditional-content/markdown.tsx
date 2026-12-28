"use client"

import { ConditionalContent } from "@minthe-ui/ui/conditional-content";

const MarkdownExample = () => (
  <div className="folium w-full max-w-120">
    <ConditionalContent.Root aria-labelledby="agents">
      <ConditionalContent.Header>
        <ConditionalContent.Title id="agents">Agents</ConditionalContent.Title>
      </ConditionalContent.Header>
      <ConditionalContent.Content data-folium-flow="">
        <p>To publish, run:</p>
        <pre>
          <code>mint deploy</code>
        </pre>
      </ConditionalContent.Content>
    </ConditionalContent.Root>
  </div>
);

export default MarkdownExample;
