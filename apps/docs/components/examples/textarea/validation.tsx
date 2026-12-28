"use client";

import { Textarea } from "@minthe-ui/ui/textarea";

const ValidationExample = () => (
  <Textarea.Root className="w-60" name="feedback" validationMode="onBlur">
    <Textarea.Header>
      <Textarea.Label>What went wrong?</Textarea.Label>
    </Textarea.Header>
    <Textarea.Group>
      <Textarea.Control placeholder="Describe the problem" required />
    </Textarea.Group>
    <Textarea.Description>Our team reads every report.</Textarea.Description>
    <Textarea.Error match="valueMissing">
      Add a few words to continue.
    </Textarea.Error>
  </Textarea.Root>
);

export default ValidationExample;