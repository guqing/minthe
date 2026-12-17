import { LayoutGrid, List } from "lucide-react";
import { SegmentedControl, SegmentedControlItem } from "@minthe/ui/segmented-control";

const SmallExample = () => (
  <SegmentedControl aria-label="Layout" defaultValue="list" size="small">
    <SegmentedControlItem iconLeft={<List strokeWidth={1.5} />} value="list">
      List
    </SegmentedControlItem>
    <SegmentedControlItem iconLeft={<LayoutGrid strokeWidth={1.5} />} value="grid">
      Grid
    </SegmentedControlItem>
  </SegmentedControl>
);

export default SmallExample;
