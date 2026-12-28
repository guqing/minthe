"use client";

import { Skeleton } from "@minthe-ui/ui/skeleton";

const ROWS = ["first", "second", "third"];

const RowsExample = () => (
  <ul aria-busy="true" className="flex w-fit max-w-72 flex-col gap-4">
    {ROWS.map((row) => (
      <li className="flex items-center gap-2.5" key={row}>
        <Skeleton className="size-8" />
        <div className="flex flex-1 flex-col gap-1.5">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </li>
    ))}
  </ul>
);

export default RowsExample;