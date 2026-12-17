import { Button } from "@minthe/ui/button";
import { Input } from "@minthe/ui/input";
import { Kbd } from "@minthe/ui/kbd";

const InControlsExample = () => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    <div className="relative w-60">
      <Input
        aria-keyshortcuts="Meta+K Control+K"
        aria-label="Search"
        className="pe-12"
        placeholder="Search docs"
        type="search"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 end-1.5 flex items-center touch:hidden"
      >
        <Kbd meta>K</Kbd>
      </span>
    </div>
    <Button
      aria-keyshortcuts="Meta+Enter Control+Enter"
      shortcut={<Kbd enter meta />}
      size="base"
      variant="primary"
    >
      Publish
    </Button>
  </div>
);

export default InControlsExample;
