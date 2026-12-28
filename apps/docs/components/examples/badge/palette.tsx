"use client"

import { Badge } from "@minthe-ui/ui/badge";

const PaletteExample = () => (
  <div className="flex flex-wrap items-center justify-center gap-2">
    <Badge color="violet" size="base" type="color">
      Guides
    </Badge>
    <Badge color="sky" size="base" type="color">
      API
    </Badge>
    <Badge color="teal" size="base" type="color">
      SDK
    </Badge>
    <Badge color="plum" size="base" type="color">
      Blog
    </Badge>
    <Badge color="crimson" size="base" type="color">
      Legacy
    </Badge>
  </div>
);

export default PaletteExample;
