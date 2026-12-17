"use client"

import * as React from "react"
import { EditorShell } from "@minthe/ui/blocks/editor-shell"

export function EditorShellMinimalDemo() {
  const [title, setTitle] = React.useState("Quickstart")

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <EditorShell
        className="h-[440px] w-full"
        title={title}
        onTitleChange={setTitle}
        showTrialBar={false}
        editedLabel="Edited just now"
        sidebarProps={{ defaultOpen: false }}
        body={
          <p className="text-body text-muted-foreground">
            A compact editor canvas without the trial strip. The sidebar starts
            collapsed and can be expanded from the left edge. Current title:{" "}
            {title}.
          </p>
        }
      />
    </div>
  )
}
