"use client"

import { Frame } from "@minthe/ui/frame"

const SHOT =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='320'%3E%3Crect width='640' height='320' fill='rgb(76%2C187%2C165)'/%3E%3Crect x='24' y='24' width='592' height='44' rx='8' fill='white' fill-opacity='0.85'/%3E%3Crect x='24' y='88' width='280' height='208' rx='8' fill='white' fill-opacity='0.55'/%3E%3Crect x='324' y='88' width='292' height='208' rx='8' fill='white' fill-opacity='0.35'/%3E%3C/svg%3E"

export function FrameFramedMediaDemo() {
  return (
    <div className="w-full max-w-xl">
      <Frame caption="A framed image keeps the default inner padding.">
        <img src={SHOT} alt="Editor interface preview" />
      </Frame>
    </div>
  )
}
