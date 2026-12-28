"use client";

import { Highlight } from "@minthe-ui/ui/highlight";

const MarkExample = () => (
  <div className="folium max-w-120">
    <p>
      The{" "}
      <Highlight background="plum" render={<mark />}>
        rate limit
      </Highlight>{" "}
      resets every minute. Requests over the{" "}
      <Highlight background="plum" render={<mark />}>
        rate limit
      </Highlight>{" "}
      return a 429.
    </p>
  </div>
);

export default MarkExample;