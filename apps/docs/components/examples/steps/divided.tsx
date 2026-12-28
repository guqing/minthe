"use client";

import { Steps } from "@minthe-ui/ui/steps";

const DividedExample = () => (
  <Steps.Root background className="w-full max-w-80" variant="divided">
    <Steps.Item>
      <Steps.Marker />
      <Steps.Content>
        <Steps.Title>Install the CLI</Steps.Title>
        <Steps.Description>Run npm i -g mint.</Steps.Description>
      </Steps.Content>
    </Steps.Item>
    <Steps.Item>
      <Steps.Marker />
      <Steps.Content>
        <Steps.Title>Create a project</Steps.Title>
        <Steps.Description>Start from the template.</Steps.Description>
      </Steps.Content>
    </Steps.Item>
    <Steps.Item>
      <Steps.Marker />
      <Steps.Content>
        <Steps.Title>Deploy</Steps.Title>
        <Steps.Description>Push to main to go live.</Steps.Description>
      </Steps.Content>
    </Steps.Item>
  </Steps.Root>
);

export default DividedExample;