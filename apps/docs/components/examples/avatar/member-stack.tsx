"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "@minthe/ui/avatar"

export function AvatarMemberStackDemo() {
  return (
    <AvatarGroup aria-label="4 editors">
      <Avatar size="sm">
        <AvatarFallback name="Ada Lovelace" />
      </Avatar>
      <Avatar size="sm">
        <AvatarFallback name="Grace Hopper" />
      </Avatar>
      <Avatar size="sm">
        <AvatarFallback name="Linus Torvalds" />
      </Avatar>
      <Avatar size="sm">
        <AvatarFallback>+2</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  )
}
