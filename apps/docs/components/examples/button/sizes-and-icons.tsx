import { ArrowUpRight, Ellipsis, Plus } from "lucide-react";
import { Button } from "@minthe/ui/button";

const SizesAndIconsExample = () => (
  <div className="flex flex-col items-start gap-3 max-sm:items-center">
    <div className="flex flex-wrap items-center gap-2 max-sm:justify-center">
      <Button iconLeft={<Plus strokeWidth={1.5} />} size="base" variant="secondary">
        New page
      </Button>
      <Button iconRight={<ArrowUpRight strokeWidth={1.5} />} size="base" variant="secondary">
        Open site
      </Button>
      <Button
        aria-label="More actions"
        iconLeft={<Ellipsis strokeWidth={1.5} />}
        shape="square"
        size="base"
        variant="secondary"
      />
    </div>
    <div className="flex flex-wrap items-center gap-2 max-sm:justify-center">
      <Button iconLeft={<Plus strokeWidth={1.5} />} size="small" variant="secondary">
        New page
      </Button>
      <Button iconRight={<ArrowUpRight strokeWidth={1.5} />} size="small" variant="secondary">
        Open site
      </Button>
      <Button
        aria-label="More actions"
        iconLeft={<Ellipsis strokeWidth={1.5} />}
        shape="square"
        size="small"
        variant="secondary"
      />
    </div>
  </div>
);

export default SizesAndIconsExample;
