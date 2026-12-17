"use client"

import { useState } from "react"
import { Textarea } from "@minthe/ui/textarea"

export function TextareaBasicDemo() {
  const [value, setValue] = useState(
    "素笺是一个文档平台。页面用 MDX 写，导航和外观集中在一份配置里。"
  )

  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        maxLength={120}
        aria-label="Page description"
      />
      <span className="self-end text-meta-sm text-muted-foreground">
        {value.length} / 120
      </span>
    </div>
  )
}
