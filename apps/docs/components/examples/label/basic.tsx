"use client"

import { useState } from "react"
import { Input } from "@minthe/ui/input"
import { Label } from "@minthe/ui/label"

export function LabelBasicDemo() {
  const [name, setName] = useState("素笺")

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="label-basic-name">Project name</Label>
      <Input
        id="label-basic-name"
        value={name}
        onValueChange={setName}
        placeholder="Untitled project"
      />
      <span className="text-meta-sm text-muted-foreground">
        Value: {name || "empty"}
      </span>
    </div>
  )
}
