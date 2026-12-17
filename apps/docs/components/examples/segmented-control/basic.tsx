"use client"

import { SegmentedControl, SegmentedControlItem } from "@minthe/ui/segmented-control";

const BasicExample = () => (
  <SegmentedControl aria-label="Density" defaultValue="comfortable">
    <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
    <SegmentedControlItem value="comfortable">
      Comfortable
    </SegmentedControlItem>
    <SegmentedControlItem value="spacious">Spacious</SegmentedControlItem>
  </SegmentedControl>
);

export default BasicExample;
