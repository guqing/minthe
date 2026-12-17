"use client"

import { Image } from "@minthe/ui/image"

const SAMPLE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='720' height='400'%3E%3Crect width='720' height='400' fill='rgb(76%2C187%2C165)'/%3E%3Ccircle cx='180' cy='200' r='72' fill='white' fill-opacity='0.85'/%3E%3Crect x='320' y='150' width='280' height='22' rx='6' fill='white' fill-opacity='0.85'/%3E%3Crect x='320' y='192' width='200' height='14' rx='6' fill='white' fill-opacity='0.55'/%3E%3Crect x='320' y='222' width='240' height='14' rx='6' fill='white' fill-opacity='0.4'/%3E%3C/svg%3E"

export function ImageDefaultDemo() {
  return (
    <div className="w-full max-w-xl">
      <Image
        src={SAMPLE}
        alt="Product dashboard illustration"
        caption="Click the image to open it in a zoom dialog."
      />
    </div>
  )
}
