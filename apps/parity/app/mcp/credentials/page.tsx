import { KeyRound, Plus } from "lucide-react"
import { Button } from "@minthe-ui/ui/button"
import { Card } from "@minthe-ui/ui/card"
import { McpSidebar } from "@/components/nav-sidebars"
import { ParityShell } from "@/components/parity-shell"
import { TopBar } from "@/components/top-bar"

export default function McpCredentialsPage() {
  return (
    <ParityShell sidebar={<McpSidebar section="credentials" />}>
      <TopBar breadcrumbs={[{ label: "MCP" }, { label: "Credentials" }]} />
      <main className="min-h-0 flex-1 overflow-y-auto bg-background">
        <div className="mx-auto flex w-full max-w-[800px] flex-col gap-2 px-4 pt-6 pb-10">
          <div className="flex flex-col gap-1 px-4">
            <h1 className="text-body text-muted-foreground">Credentials</h1>
            <p className="text-body text-muted-foreground">
              Let agents and gateways connect to the Minthe MCP without
              signing in. Secrets are shown once.
            </p>
          </div>
          <Card className="gap-0 p-0 shadow-weak">
            <div className="flex items-center justify-between gap-4 p-4">
              <p className="text-body-lg-strong text-foreground">
                0 active credentials
              </p>
              <Button variant="secondary" size="base">
                <Plus aria-hidden="true" />
                Create credential
              </Button>
            </div>
            <div className="flex flex-col items-center gap-2 border-t border-border px-4 py-10 text-center">
              <span className="flex size-9 items-center justify-center rounded-md border border-border bg-muted text-icon">
                <KeyRound className="size-4" aria-hidden="true" />
              </span>
              <p className="text-label text-foreground">No credentials yet</p>
              <p className="text-meta-sm text-muted-foreground">
                Create one to give an agent or gateway access.
              </p>
            </div>
          </Card>
        </div>
      </main>
    </ParityShell>
  )
}
