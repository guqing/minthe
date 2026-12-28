"use client";

import { Skeleton } from "@minthe-ui/ui/skeleton";

const CardExample = () => (
  <div
    aria-busy="true"
    className="flex w-80 flex-col gap-4 rounded-box-8 bg-surface-main-surface-1 p-4 shadow-weak forced-colors:border"
  >
    <Skeleton className="h-5 w-24" />
    <Skeleton className="h-40 w-full rounded-box-6" />
    <div className="flex flex-col gap-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  </div>
);

export default CardExample;