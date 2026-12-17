"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@minthe/ui/avatar"

const AVATAR_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Crect width='96' height='96' fill='rgb(76%2C187%2C165)'/%3E%3Ccircle cx='48' cy='36' r='16' fill='white'/%3E%3Cpath d='M20 88c4-18 16-28 28-28s24 10 28 28' fill='white'/%3E%3C/svg%3E"

export function AvatarMemberStackDemo() {
  return (
    <AvatarGroup aria-label="5 editors">
      <Avatar size="sm">
        <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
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
