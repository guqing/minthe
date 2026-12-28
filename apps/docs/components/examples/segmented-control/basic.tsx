"use client";

import { SegmentedControl } from "@minthe-ui/ui/segmented-control";

const BasicExample = () => (
  <SegmentedControl.Root aria-label="Density" defaultValue="comfortable">
    <SegmentedControl.Item value="compact">Compact</SegmentedControl.Item>
    <SegmentedControl.Item value="comfortable">
      Comfortable
    </SegmentedControl.Item>
    <SegmentedControl.Item value="spacious">Spacious</SegmentedControl.Item>
  </SegmentedControl.Root>
);

export default BasicExample;