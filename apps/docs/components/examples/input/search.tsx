"use client";

import { Input } from "@minthe-ui/ui/input";
import { Kbd } from "@minthe-ui/ui/kbd";

const SearchExample = () => (
  <Input.Root className="w-full max-w-60" name="search">
    <Input.Group size="base">
      <Input.Control
        aria-keyshortcuts="Meta+K"
        aria-label="Search docs"
        placeholder="Search…"
        type="search"
      />
      <Input.Shortcut>
        <Kbd meta>K</Kbd>
      </Input.Shortcut>
    </Input.Group>
  </Input.Root>
);

export default SearchExample;