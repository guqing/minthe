"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@minthe/ui/avatar"

const AVATAR_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Crect width='96' height='96' fill='rgb(76%2C187%2C165)'/%3E%3Ccircle cx='48' cy='36' r='16' fill='white'/%3E%3Cpath d='M20 88c4-18 16-28 28-28s24 10 28 28' fill='white'/%3E%3C/svg%3E"

export function AvatarDefaultDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar size="lg">
        <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
        <AvatarFallback name="Ada Lovelace" />
      </Avatar>
      <div className="flex flex-col">
        <span className="text-label text-foreground">Ada Lovelace</span>
        <span className="text-meta-sm text-muted-foreground">Editor</span>
      </div>
    </div>
  )
}
