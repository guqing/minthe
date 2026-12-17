import { Monitor, Moon, Sun } from "lucide-react";
import { SegmentedControl, SegmentedControlItem } from "@minthe/ui/segmented-control";

const IconOnlyExample = () => (
  <SegmentedControl aria-label="Theme" defaultValue="system">
    <SegmentedControlItem
      aria-label="Light"
      iconLeft={<Sun strokeWidth={1.5} />}
      value="light"
    />
    <SegmentedControlItem
      aria-label="Dark"
      iconLeft={<Moon strokeWidth={1.5} />}
      value="dark"
    />
    <SegmentedControlItem
      aria-label="System"
      iconLeft={<Monitor strokeWidth={1.5} />}
      value="system"
    />
  </SegmentedControl>
);

export default IconOnlyExample;
