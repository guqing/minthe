"use client"

import { Image } from "@minthe/ui/image"

const INSPECTOR =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='720' height='400'%3E%3Crect width='720' height='400' fill='rgb(76%2C187%2C165)'/%3E%3Crect x='48' y='48' width='624' height='304' rx='16' fill='white' fill-opacity='0.85'/%3E%3Crect x='88' y='96' width='240' height='18' rx='4' fill='rgb(76%2C187%2C165)'/%3E%3Crect x='88' y='136' width='360' height='12' rx='4' fill='rgb(76%2C187%2C165)' fill-opacity='0.55'/%3E%3Crect x='88' y='168' width='300' height='12' rx='4' fill='rgb(76%2C187%2C165)' fill-opacity='0.35'/%3E%3C/svg%3E"

export function ImageDocumentationFigureDemo() {
  return (
    <div className="w-full max-w-xl">
      <Image
        src={INSPECTOR}
        alt="Inspector panel showing spacing tokens"
        caption="Inspector surfaces the active spacing token."
        loading="lazy"
      />
    </div>
  )
}
