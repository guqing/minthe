"use client";

import { Tabs } from "@minthe-ui/ui/tabs";

const SegmentedExample = () => (
  <Tabs.Root className="w-fit max-w-80" defaultValue="npm" variant="segmented">
    <Tabs.List aria-label="Package manager">
      <Tabs.Tab value="npm">npm</Tabs.Tab>
      <Tabs.Tab value="pnpm">pnpm</Tabs.Tab>
      <Tabs.Tab value="yarn">yarn</Tabs.Tab>
      <Tabs.Indicator />
    </Tabs.List>
    <Tabs.Panel value="npm">
      <code className="text-13-mono">npm i -g mint</code>
    </Tabs.Panel>
    <Tabs.Panel value="pnpm">
      <code className="text-13-mono">pnpm add -g mint</code>
    </Tabs.Panel>
    <Tabs.Panel value="yarn">
      <code className="text-13-mono">yarn global add mint</code>
    </Tabs.Panel>
  </Tabs.Root>
);

export default SegmentedExample;