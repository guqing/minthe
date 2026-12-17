"use client"

import { Avatar, AvatarFallback } from "@minthe/ui/avatar"

export function AvatarSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Avatar size="xs">
        <AvatarFallback name="Ada Lovelace" />
      </Avatar>
      <Avatar size="sm">
        <AvatarFallback name="Grace Hopper" />
      </Avatar>
      <Avatar size="md">
        <AvatarFallback name="Linus Torvalds" />
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback name="Margaret Hamilton" />
      </Avatar>
      <Avatar size="xl">
        <AvatarFallback name="Katherine Johnson" />
      </Avatar>
    </div>
  )
}
