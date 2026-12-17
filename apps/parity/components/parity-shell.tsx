"use client"

import type { ReactNode } from "react"
import { Rail } from "./rail"

export function ParityShell({
  sidebar,
  children,
}: {
  sidebar: ReactNode
  children: ReactNode
}) {
  return (
    <div
      data-parity-shell
      className="flex h-dvh w-full overflow-hidden bg-background text-foreground"
    >
      <Rail />
      {sidebar}
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  )
}
