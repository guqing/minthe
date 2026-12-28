"use client";

import { Kbd } from "@minthe-ui/ui/kbd";

const KeysExample = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Kbd meta shift>
      P
    </Kbd>
    <Kbd alt>F</Kbd>
    <Kbd enter />
    <Kbd esc />
  </div>
);

export default KeysExample;