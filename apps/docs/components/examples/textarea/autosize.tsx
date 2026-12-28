"use client";

import { Textarea } from "@minthe-ui/ui/textarea";

const AutosizeExample = () => (
  <Textarea.Root className="w-60" name="message">
    <Textarea.Header>
      <Textarea.Label>Message</Textarea.Label>
    </Textarea.Header>
    <Textarea.Group>
      <Textarea.Control
        autosize
        maxRows={6}
        minRows={2}
        placeholder="Ask the assistant"
      />
    </Textarea.Group>
  </Textarea.Root>
);

export default AutosizeExample;