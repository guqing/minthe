"use client"

import { Download, FileText } from "lucide-react"
import {
  Embed,
  EmbedAction,
  EmbedContent,
  EmbedIcon,
  EmbedMeta,
  EmbedTitle,
} from "@minthe/ui/embed"

export function EmbedDownloadableFileCardDemo() {
  return (
    <div className="w-full max-w-xl">
      <Embed
        interactive
        render={
          <a
            href="data:text/plain;charset=utf-8,Guide"
            download="guide.txt"
          />
        }
      >
        <EmbedIcon>
          <FileText />
        </EmbedIcon>
        <EmbedContent>
          <EmbedTitle>guide.txt</EmbedTitle>
          <EmbedMeta>1 KB · TXT</EmbedMeta>
        </EmbedContent>
        <EmbedAction>
          <Download aria-hidden="true" />
        </EmbedAction>
      </Embed>
    </div>
  )
}
