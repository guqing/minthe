"use client"

import { Avatar, AvatarFallback, type AvatarSize } from "@minthe/ui/avatar";

const SIZES: AvatarSize[] = [16, 18, 20, 24, 28, 32, 40, 48];

const SizesExample = () => (
  <div className="flex flex-wrap items-center justify-center gap-3 @max-[19.5rem]:grid @max-[19.5rem]:grid-cols-4 @max-[19.5rem]:justify-items-center">
    {SIZES.map((size) => (
      <Avatar aria-label="Ada Lovelace" key={size} size={size}>
        <AvatarFallback>Ada Lovelace</AvatarFallback>
      </Avatar>
    ))}
  </div>
);

export default SizesExample;
