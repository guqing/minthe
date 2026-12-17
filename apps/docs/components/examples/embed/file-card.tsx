"use client"

import { FileText } from "lucide-react"
import {
  Embed,
  EmbedAction,
  EmbedContent,
  EmbedDescription,
  EmbedIcon,
  EmbedMeta,
  EmbedTitle,
} from "@minthe/ui/embed"

export function EmbedFileCardDemo() {
  return (
    <div className="w-full max-w-xl">
      <Embed>
        <EmbedIcon>
          <FileText />
        </EmbedIcon>
        <EmbedContent>
          <EmbedTitle>brand-guidelines.pdf</EmbedTitle>
          <EmbedDescription>
            Logo usage, spacing and color rules for 2026.
          </EmbedDescription>
          <EmbedMeta>2.4 MB · PDF</EmbedMeta>
        </EmbedContent>
        <EmbedAction>
          <FileText aria-hidden="true" />
        </EmbedAction>
      </Embed>
    </div>
  )
}
