import { ChevronDown, Ellipsis, Play } from "lucide-react"
import { Avatar, AvatarFallback } from "@minthe-ui/ui/avatar"
import { Button } from "@minthe-ui/ui/button"
import { EditorDocument } from "@/components/editor-document"
import { EditorSidebar } from "@/components/editor-sidebar"
import { ParityShell } from "@/components/parity-shell"
import { TopBar } from "@/components/top-bar"
import { TrialBanner } from "@/components/trial-banner"
import { pageBySlug, seedPages } from "@/lib/prototype"

export default async function EditorPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page: pageParam } = await searchParams
  const requested = pageParam ? pageBySlug(seedPages, pageParam) : undefined
  const page = requested ?? seedPages[0]

  return (
    <ParityShell sidebar={<EditorSidebar selectedId={page.slug} />}>
      <TrialBanner title="Your team is on a free trial until November 26, 2026." />
      <TopBar
        showSearch
        actions={
          <>
            <span className="text-body text-muted-foreground">
              Edited 2h ago
            </span>
            <Avatar
              size="sm"
              className="rounded-md border border-border bg-muted"
            >
              <AvatarFallback name="G" />
            </Avatar>
            <Button
              variant="ghost"
              size="base"
              shape="square"
              aria-label="Preview"
              title="Preview"
              className="size-8"
            >
              <Play aria-hidden="true" />
            </Button>
            <Button
              variant="primary"
              size="base"
              aria-label="Publish"
              aria-haspopup="dialog"
            >
              Publish
              <ChevronDown className="size-3.5" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="base"
              shape="square"
              aria-label="More options"
              title="More options"
              className="size-8"
            >
              <Ellipsis aria-hidden="true" />
            </Button>
          </>
        }
      />
      <main
        aria-label="Editor"
        className="min-h-0 flex-1 overflow-y-auto bg-background"
      >
        <EditorDocument page={page} />
      </main>
    </ParityShell>
  )
}
