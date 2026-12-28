"use client";

import { Skeleton } from "@minthe-ui/ui/skeleton";

const TextExample = () => (
  <div aria-busy="true" className="flex w-72 flex-col gap-2">
    <Skeleton className="h-5 w-1/2" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-2/3" />
  </div>
);

export default TextExample;