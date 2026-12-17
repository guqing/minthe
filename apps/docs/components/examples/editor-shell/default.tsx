"use client"

import * as React from "react"
import { EditorShell } from "@minthe/ui/blocks/editor-shell"

export function EditorShellDefaultDemo() {
  const [title, setTitle] = React.useState("Getting Started")
  const [preview, setPreview] = React.useState(false)
  const [lastAction, setLastAction] = React.useState("None")

  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      <EditorShell
        className="h-[600px] w-full"
        title={title}
        onTitleChange={setTitle}
        previewActive={preview}
        onPreview={() => {
          setPreview((current) => !current)
          setLastAction(preview ? "preview off" : "preview on")
        }}
        onAskAgent={() => setLastAction("ask agent")}
        onSearch={() => setLastAction("search")}
        onPublish={() => setLastAction("publish")}
        onExplorePlans={() => setLastAction("explore plans")}
        onDismissTrial={() => setLastAction("dismiss trial")}
        onMoreAction={(id) => setLastAction(`more: ${id}`)}
        body={
          <>
            {preview ? (
              <p className="text-body-lg text-muted-foreground">
                Preview mode is on. Readers see the published layout for
                &quot;{title}&quot;.
              </p>
            ) : (
              <>
                <p className="text-body-lg text-muted-foreground">
                  Mintlify Starter Kit is a documentation template with
                  navigation, search, and API reference out of the box.
                </p>
                <h2 className="mt-2 text-subheading">Installation</h2>
                <p className="text-body text-muted-foreground">
                  Edit the page title directly in the canvas, then preview or
                  publish from the sticky top bar.
                </p>
              </>
            )}
            <div className="rounded-lg border border-border bg-card p-4 text-body text-muted-foreground">
              Last action: {lastAction}
            </div>
          </>
        }
      />
    </div>
  )
}
