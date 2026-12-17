import { ArrowUpRight, Copy, Plus } from "lucide-react"
import { Button } from "@minthe/ui/button"
import { Card } from "@minthe/ui/card"
import { Field, FieldLabel } from "@minthe/ui/field"
import { Input } from "@minthe/ui/input"
import { Switch } from "@minthe/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@minthe/ui/tabs"
import { McpSidebar } from "@/components/nav-sidebars"
import { ParityShell } from "@/components/parity-shell"
import { TopBar } from "@/components/top-bar"

type Client = {
  id: string
  label: string
  connector: string
  connectorDetail: string
  commandLabel: string
  command: string
}

const clients: Client[] = [
  {
    id: "claude",
    label: "Claude",
    connector: "Official Claude connector",
    connectorDetail:
      "Install the official connector to manage your projects from Claude.ai",
    commandLabel: "Claude Code",
    command: "claude mcp add --transport http mintlify https://mcp.mintlify.com",
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    connector: "Official ChatGPT connector",
    connectorDetail:
      "Install the official connector to manage your projects from ChatGPT",
    commandLabel: "Custom MCP client",
    command: "https://mcp.mintlify.com",
  },
  {
    id: "cursor",
    label: "Cursor",
    connector: "Cursor MCP",
    connectorDetail: "Add the Mintlify MCP server to your Cursor settings",
    commandLabel: "Cursor",
    command:
      "npx mcp-remote https://mcp.mintlify.com --header x-mintlify-api-key:YOUR_KEY",
  },
  {
    id: "others",
    label: "Others",
    connector: "Any MCP client",
    connectorDetail: "Connect any client that supports remote MCP servers",
    commandLabel: "Client command",
    command: "https://mcp.mintlify.com",
  },
]

function CommandBlock({ label, command }: { label: string; command: string }) {
  return (
    <div className="flex flex-col gap-2.5 border-t border-border p-4">
      <div className="flex flex-col gap-1">
        <h3 className="text-body-lg-strong text-foreground">{label}</h3>
        <p className="text-body text-muted-foreground">
          Run this command in your terminal to add the MCP server to {label}
        </p>
      </div>
      <div className="flex items-center gap-2 rounded-md border border-border bg-muted p-1 pl-3">
        <code className="min-w-0 flex-1 overflow-x-auto font-mono text-code-sm whitespace-nowrap text-foreground">
          {command}
        </code>
        <Button
          variant="ghost"
          size="small"
          shape="square"
          aria-label="Copy command"
          title="Copy command"
        >
          <Copy aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}

export default function McpPage() {
  return (
    <ParityShell sidebar={<McpSidebar section="configure" />}>
      <TopBar breadcrumbs={[{ label: "MCP" }, { label: "Configure" }]} />
      <main className="min-h-0 flex-1 overflow-y-auto bg-background">
        <div className="mx-auto flex w-full max-w-[800px] flex-col gap-8 px-4 pt-6 pb-10">
          <section className="flex flex-col gap-2.5">
            <h1 className="px-4 text-body text-muted-foreground">Connect</h1>
            <Tabs defaultValue="claude" className="gap-0">
              <TabsList className="mx-4 mb-0 self-start">
                {clients.map((client) => (
                  <TabsTrigger key={client.id} value={client.id}>
                    {client.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {clients.map((client) => (
                <TabsContent key={client.id} value={client.id}>
                  <Card className="gap-0 p-0 shadow-weak">
                    <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <h2 className="text-body-lg-strong text-foreground">
                          {client.connector}
                        </h2>
                        <p className="text-body text-muted-foreground">
                          {client.connectorDetail}
                        </p>
                      </div>
                      <Button variant="primary" size="base">
                        Install connector
                        <ArrowUpRight aria-hidden="true" />
                      </Button>
                    </div>
                    <CommandBlock
                      label={client.commandLabel}
                      command={client.command}
                    />
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="px-4 text-body text-muted-foreground">Publishing</h2>
            <Card className="flex-row items-start justify-between gap-4 p-4 shadow-weak">
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="text-body-lg text-foreground">
                  Push directly to your deploy branch
                </h3>
                <p className="text-body text-muted-foreground">
                  Mintlify hosts this repository, so MCP changes always push
                  directly.
                </p>
              </div>
              <Switch aria-label="Push directly to your deploy branch" />
            </Card>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="px-4 text-body text-muted-foreground">
              Redirect URIs
            </h2>
            <Card className="flex flex-col gap-4 p-4 shadow-weak">
              <div className="flex flex-col gap-1">
                <h3 className="text-body-lg-strong text-foreground">
                  Allowed domains
                </h3>
                <p className="text-body text-muted-foreground">
                  Restrict OAuth callbacks for Mintlify MCP and your docs-site
                  MCP to trusted domains. Popular MCP clients such as Claude,
                  ChatGPT, and Cursor are always allowed; add custom domains to
                  permit other clients.
                </p>
              </div>
              <Field>
                <FieldLabel htmlFor="mcp-allowed-domain">Domain</FieldLabel>
                <div className="flex items-center gap-2">
                  <Input
                    id="mcp-allowed-domain"
                    placeholder="example.com or myapp://callback"
                  />
                  <Button
                    variant="secondary"
                    size="base"
                    className="shrink-0"
                  >
                    <Plus aria-hidden="true" />
                    Add domain
                  </Button>
                </div>
              </Field>
            </Card>
          </section>
        </div>
      </main>
    </ParityShell>
  )
}
