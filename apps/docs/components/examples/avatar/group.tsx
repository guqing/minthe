"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "@minthe/ui/avatar"

export function AvatarGroupDemo() {
  return (
    <AvatarGroup aria-label="Project editors">
      <Avatar size="md">
        <AvatarFallback name="Ada Lovelace" />
      </Avatar>
      <Avatar size="md">
        <AvatarFallback name="Grace Hopper" />
      </Avatar>
      <Avatar size="md">
        <AvatarFallback name="Linus Torvalds" />
      </Avatar>
      <Avatar size="md">
        <AvatarFallback>+3</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  )
}
