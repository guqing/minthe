"use client"

import * as React from "react"
import { FileText, Settings } from "lucide-react"
import { Rail } from "@minthe/ui/blocks/rail"

export function RailCustomItemsDemo() {
  const [active, setActive] = React.useState("docs")
  const [theme, setTheme] = React.useState<"light" | "dark">("dark")

  return (
    <div className="flex h-[420px] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-background">
      <Rail
        activeId={active}
        onSelect={(item) => setActive(item.id)}
        items={[
          { id: "docs", label: "Docs", icon: <FileText /> },
          { id: "settings", label: "Settings", icon: <Settings /> },
        ]}
        secondaryItems={[]}
        footerItems={[]}
        defaultTheme="dark"
        onThemeChange={setTheme}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
        <p className="text-meta text-muted-foreground">Custom items</p>
        <h3 className="text-subheading">Active item: {active}</h3>
        <p className="text-body text-muted-foreground">
          Only the Docs and Settings entries remain in the primary list.
          Search, help, project, and profile menus stay available.
        </p>
        <p className="mt-auto text-meta-sm text-muted-foreground">
          Current theme: {theme}
        </p>
      </div>
    </div>
  )
}
