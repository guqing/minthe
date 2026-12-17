"use client"

import { useState } from "react"
import { UserRound } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@minthe/ui/avatar"

const AVATAR_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Crect width='96' height='96' fill='rgb(76%2C187%2C165)'/%3E%3Ccircle cx='48' cy='36' r='16' fill='white'/%3E%3Cpath d='M20 88c4-18 16-28 28-28s24 10 28 28' fill='white'/%3E%3C/svg%3E"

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

export function AvatarFallbackDemo() {
  const [showImage, setShowImage] = useState(true)

  return (
    <div className="flex items-center gap-4">
      <Avatar size="xl">
        <AvatarImage
          src={showImage ? AVATAR_IMAGE : undefined}
          alt="Ada Lovelace"
        />
        <AvatarFallback name="Ada Lovelace" />
      </Avatar>
      <Avatar size="xl">
        <AvatarFallback>
          <UserRound />
        </AvatarFallback>
      </Avatar>
      <Button
        variant="secondary"
        size="small"
        onClick={() => setShowImage((value) => !value)}
      >
        {showImage ? "Show initials" : "Show image"}
      </Button>
    </div>
  )
}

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
        <AvatarFallback>+3</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  )
}
