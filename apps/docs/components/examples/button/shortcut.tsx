"use client"

import { Button } from "@minthe-ui/ui/button";
import { Kbd } from "@minthe-ui/ui/kbd";

const ShortcutExample = () => (
  <div className="flex flex-wrap items-center justify-center gap-2">
    <Button
      aria-keyshortcuts="Meta+S Control+S"
      shortcut={<Kbd meta>S</Kbd>}
      size="base"
      variant="primary"
    >
      Save
    </Button>
    <Button
      aria-keyshortcuts="Meta+K Control+K"
      shortcut={<Kbd meta>K</Kbd>}
      size="base"
      variant="secondary"
    >
      Search
    </Button>
    <Button
      aria-keyshortcuts="Escape"
      shortcut={<Kbd esc />}
      size="base"
      variant="ghost"
    >
      Close
    </Button>
  </div>
);

export default ShortcutExample;
