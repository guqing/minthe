"use client"

import { Frame } from "@minthe-ui/ui/frame";
import { Steps } from "@minthe-ui/ui/steps";

const STEPS = ["Install the CLI", "Create a project", "Deploy"];

const MixedContentExample = () => (
  <Frame.Root className="w-full max-w-120">
    <Frame.Content>
      <p>Publish your first page in three steps.</p>
      <Steps.Root>
        {STEPS.map((step) => (
          <Steps.Item key={step}>
            <Steps.Marker />
            <Steps.Content>
              <Steps.Title>{step}</Steps.Title>
            </Steps.Content>
          </Steps.Item>
        ))}
      </Steps.Root>
    </Frame.Content>
  </Frame.Root>
);

export default MixedContentExample;
