"use client"

import * as React from "react"
import {
  Check,
  Copy,
  ExternalLink,
  Home,
  KeyRound,
  Plug,
  Plus,
  X,
} from "lucide-react"
import { cn } from "@/lib/cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export type McpPage = "configure" | "credentials"
export type McpClientId = "claude" | "chatgpt" | "cursor" | "others"

interface McpClientConfig {
  id: McpClientId
  label: string
  title: string
  description: string
  showInstall: boolean
  commandTitle: string
  commandDescription: string
  command: (serverUrl: string) => string
}

const CLIENTS: McpClientConfig[] = [
  {
    id: "claude",
    label: "Claude",
    title: "Official Claude connector",
    description:
      "Install the official connector to manage your projects from Claude.ai",
    showInstall: true,
    commandTitle: "Claude Code",
    commandDescription:
      "Run this command in your terminal to add the MCP server to Claude Code",
    command: (serverUrl) =>
      `claude mcp add --transport http mintlify ${serverUrl}`,
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    title: "Official ChatGPT connector",
    description:
      "Install the official connector to manage your projects from ChatGPT",
    showInstall: true,
    commandTitle: "ChatGPT",
    commandDescription:
      "Connect the MCP server as a custom connector in ChatGPT settings",
    command: (serverUrl) => `${serverUrl}/chatgpt`,
  },
  {
    id: "cursor",
    label: "Cursor",
    title: "Cursor",
    description: "Add the MCP server to Cursor to edit docs from your editor",
    showInstall: false,
    commandTitle: "Cursor command",
    commandDescription:
      "Run this command in your terminal to add the MCP server to Cursor",
    command: (serverUrl) =>
      `npx mcp-remote ${serverUrl} --transport http`,
  },
  {
    id: "others",
    label: "Others",
    title: "Other MCP clients",
    description:
      "Use the server URL in any MCP-compatible client that supports HTTP transport",
    showInstall: false,
    commandTitle: "Server URL",
    commandDescription: "Copy the endpoint into your client configuration",
    command: (serverUrl) => serverUrl,
  },
]

export interface McpCredentialsEmptyStateProps {
  title?: React.ReactNode
  description?: React.ReactNode
  className?: string
}

function McpCredentialsEmptyState({
  title = "No credentials yet",
  description = "Create one to give an agent or gateway access.",
  className,
}: McpCredentialsEmptyStateProps) {
  return (
    <div
      data-slot="mcp-credentials-empty-state"
      role="status"
      className={cn(
        "flex flex-col items-center gap-2 px-6 py-12 text-center",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="flex size-10 items-center justify-center rounded-lg border border-border bg-card text-icon shadow-weak [&_svg]:size-4"
      >
        <KeyRound aria-hidden="true" />
      </div>
      <p className="text-label text-foreground">{title}</p>
      <p className="text-meta-sm text-muted-foreground">{description}</p>
    </div>
  )
}

interface McpCredential {
  id: number
  name: string
  secret: string
}

export interface McpConfigScreenProps {
  defaultPage?: McpPage
  page?: McpPage
  onPageChange?: (page: McpPage) => void
  defaultClient?: McpClientId
  onClientChange?: (client: McpClientId) => void
  defaultPublish?: boolean
  onPublishChange?: (enabled: boolean) => void
  defaultDomains?: string[]
  onAddDomain?: (domain: string) => void
  serverUrl?: string
  onInstallConnector?: (client: McpClientId) => void
  onCreateCredential?: (credential: { name: string }) => void
  className?: string
}

function McpConfigScreen({
  defaultPage = "configure",
  page,
  onPageChange,
  defaultClient = "claude",
  onClientChange,
  defaultPublish = false,
  onPublishChange,
  defaultDomains = [],
  onAddDomain,
  serverUrl = "https://mcp.mintlify.com",
  onInstallConnector,
  onCreateCredential,
  className,
}: McpConfigScreenProps) {
  const [internalPage, setInternalPage] = React.useState<McpPage>(defaultPage)
  const activePage = page ?? internalPage
  const [client, setClient] = React.useState<McpClientId>(defaultClient)
  const [publish, setPublish] = React.useState(defaultPublish)
  const [domains, setDomains] = React.useState<string[]>(defaultDomains)
  const [domainInput, setDomainInput] = React.useState("")
  const [copied, setCopied] = React.useState(false)
  const [credentials, setCredentials] = React.useState<McpCredential[]>([])
  const [installStatus, setInstallStatus] = React.useState("")
  const uid = React.useId()
  const connectHeadingId = `${uid}-connect-heading`
  const publishingHeadingId = `${uid}-publishing-heading`
  const publishSwitchId = `${uid}-publish-switch`
  const redirectHeadingId = `${uid}-redirect-heading`

  const handlePageChange = (next: McpPage) => {
    if (page === undefined) setInternalPage(next)
    onPageChange?.(next)
  }

  const handleClientChange = (next: McpClientId) => {
    setClient(next)
    setCopied(false)
    onClientChange?.(next)
  }

  const activeClientConfig =
    CLIENTS.find((item) => item.id === client) ?? CLIENTS[0]!
  const command = activeClientConfig.command(serverUrl)
  const trimmedDomain = domainInput.trim()

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(command)
    } catch {
      // Clipboard access is optional in restricted environments.
    }
    setCopied(true)
  }

  const handleInstall = () => {
    setInstallStatus(
      `${activeClientConfig.label} connector installation opened`
    )
    onInstallConnector?.(client)
  }

  const handleAddDomain = () => {
    if (!trimmedDomain || domains.includes(trimmedDomain)) return
    setDomains((current) => [...current, trimmedDomain])
    setDomainInput("")
    onAddDomain?.(trimmedDomain)
  }

  const handleCreateCredential = () => {
    const nextNumber = credentials.length + 1
    const credential: McpCredential = {
      id: nextNumber,
      name: `Gateway credential ${nextNumber}`,
      secret: `mcp_live_${nextNumber}_shown_once`,
    }
    setCredentials((current) => [...current, credential])
    onCreateCredential?.({ name: credential.name })
  }

  return (
    <div
      data-slot="mcp-config-screen"
      data-component="mcp-config-screen"
      className={cn(
        "flex h-full min-h-[560px] w-full overflow-hidden bg-background text-foreground",
        className
      )}
    >
      <div
        data-slot="mcp-rail"
        aria-hidden="true"
        className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-border bg-rail py-3 sm:flex"
      >
        <span className="flex size-8 items-center justify-center rounded-md text-icon [&_svg]:size-4">
          <Home aria-hidden="true" />
        </span>
        <span className="flex size-8 items-center justify-center rounded-md bg-card text-foreground shadow-weak [&_svg]:size-4">
          <Plug aria-hidden="true" />
        </span>
      </div>

      <aside
        data-slot="mcp-sidebar"
        aria-label="MCP"
        className="flex w-[280px] shrink-0 flex-col gap-5 overflow-y-auto border-r border-sidebar-border bg-sidebar px-3 py-4 text-sidebar-foreground"
      >
        <div className="px-2 text-label text-muted-foreground">MCP</div>
        <nav aria-label="MCP pages" className="flex flex-1 flex-col gap-5">
          <ul className="flex flex-col gap-0.5">
            <li>
              <button
                type="button"
                data-slot="mcp-nav-item"
                data-active={activePage === "configure" ? "" : undefined}
                aria-current={activePage === "configure" ? "page" : undefined}
                onClick={() => handlePageChange("configure")}
                className={cn(
                  "flex h-8 w-full items-center gap-2 rounded-sm px-2 text-left text-body outline-none focus-visible:shadow-focus-ring [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon",
                  activePage === "configure"
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <Plug aria-hidden="true" />
                Configure
              </button>
            </li>
          </ul>
          <div className="flex flex-col gap-0.5">
            <div className="px-2 pb-1 text-meta text-muted-foreground">
              Access
            </div>
            <button
              type="button"
              data-slot="mcp-nav-item"
              data-active={activePage === "credentials" ? "" : undefined}
              aria-current={activePage === "credentials" ? "page" : undefined}
              onClick={() => handlePageChange("credentials")}
              className={cn(
                "flex h-8 w-full items-center gap-2 rounded-sm px-2 text-left text-body outline-none focus-visible:shadow-focus-ring [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-icon",
                activePage === "credentials"
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <KeyRound aria-hidden="true" />
              Credentials
            </button>
          </div>
        </nav>
      </aside>

      <main
        data-slot="mcp-main"
        className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-background"
      >
        <div
          data-slot="mcp-content"
          className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-6"
        >
          {activePage === "configure" ? (
            <>
              <section
                data-slot="mcp-section"
                aria-labelledby={connectHeadingId}
                className="flex flex-col gap-2"
              >
                <h2
                  id={connectHeadingId}
                  className="text-body text-muted-foreground"
                >
                  Connect
                </h2>
                <div
                  data-slot="mcp-connect-card"
                  className="overflow-hidden rounded-lg border border-border bg-card shadow-weak"
                >
                <Tabs
                  value={client}
                  onValueChange={(value) => {
                    if (
                      typeof value === "string" &&
                      CLIENTS.some((item) => item.id === value)
                    ) {
                      handleClientChange(value as McpClientId)
                    }
                  }}
                  className="gap-0"
                >
                  <div className="border-b border-border p-3">
                    <TabsList aria-label="MCP client">
                      {CLIENTS.map((item) => (
                        <TabsTrigger key={item.id} value={item.id}>
                          {item.label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </div>

                  {CLIENTS.map((item) => {
                    const itemCommand = item.command(serverUrl)
                    return (
                      <TabsContent key={item.id} value={item.id}>
                        <div className="flex flex-wrap items-start justify-between gap-3 p-4">
                          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <h3 className="text-label text-foreground">
                              {item.title}
                            </h3>
                            <p className="text-body text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                          {item.showInstall ? (
                            <Button
                              variant="primary"
                              size="base"
                              onClick={handleInstall}
                            >
                              Install connector
                              <ExternalLink aria-hidden="true" />
                            </Button>
                          ) : null}
                        </div>
                        <div className="flex flex-col gap-2 border-t border-border p-4">
                          <div className="flex flex-col gap-0.5">
                            <h3 className="text-label text-foreground">
                              {item.commandTitle}
                            </h3>
                            <p className="text-body text-muted-foreground">
                              {item.commandDescription}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 rounded-md border border-border bg-muted p-1 pl-3">
                            <code
                              data-slot="mcp-command"
                              className="min-w-0 flex-1 overflow-x-auto font-mono text-code-sm text-foreground whitespace-nowrap"
                            >
                              {itemCommand}
                            </code>
                            <Button
                              variant="ghost"
                              size="small"
                              shape="square"
                              aria-label={`Copy command for ${item.label}`}
                              onClick={handleCopy}
                            >
                              {copied ? (
                                <Check aria-hidden="true" />
                              ) : (
                                <Copy aria-hidden="true" />
                              )}
                            </Button>
                          </div>
                          <span
                            role="status"
                            aria-live="polite"
                            className="text-meta-sm text-muted-foreground"
                          >
                            {copied && client === item.id ? "Copied" : ""}
                          </span>
                        </div>
                      </TabsContent>
                    )
                  })}
                </Tabs>
                </div>
                <span
                  role="status"
                  aria-live="polite"
                  className="sr-only"
                >
                  {installStatus}
                </span>
              </section>

              <section
                data-slot="mcp-section"
                aria-labelledby={publishingHeadingId}
                className="flex flex-col gap-2"
              >
                <h2
                  id={publishingHeadingId}
                  className="text-body text-muted-foreground"
                >
                  Publishing
                </h2>
                <div className="rounded-lg border border-border bg-card shadow-weak">
                  <div className="flex items-start gap-3 px-4 py-3">
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <label
                        htmlFor={publishSwitchId}
                        className="cursor-pointer text-label text-foreground"
                      >
                        Push directly to your deploy branch
                      </label>
                      <p className="text-body text-muted-foreground">
                        Mintlify hosts this repository, so MCP changes always
                        push directly.
                      </p>
                    </div>
                    <Switch
                      id={publishSwitchId}
                      checked={publish}
                      onCheckedChange={(checked) => {
                        setPublish(Boolean(checked))
                        onPublishChange?.(Boolean(checked))
                      }}
                    />
                  </div>
                </div>
              </section>

              <section
                data-slot="mcp-section"
                aria-labelledby={redirectHeadingId}
                className="flex flex-col gap-2"
              >
                <h2
                  id={redirectHeadingId}
                  className="text-body text-muted-foreground"
                >
                  Redirect URIs
                </h2>
                <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 shadow-weak">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-label text-foreground">
                      Allowed domains
                    </h3>
                    <p className="text-body text-muted-foreground">
                      Restrict OAuth callbacks for the Mintlify MCP and your
                      docs-site MCP to trusted domains. Popular MCP clients such
                      as Claude, ChatGPT, and Cursor are always allowed; add
                      custom domains to permit other clients.
                    </p>
                  </div>
                  <div className="flex items-end gap-2">
                    <Field>
                      <FieldLabel>Domain</FieldLabel>
                      <Input
                        value={domainInput}
                        onChange={(event) => setDomainInput(event.target.value)}
                        placeholder="example.com or myapp://callback"
                      />
                    </Field>
                    <Button
                      variant="secondary"
                      size="base"
                      disabled={!trimmedDomain}
                      onClick={handleAddDomain}
                    >
                      <Plus aria-hidden="true" />
                      Add domain
                    </Button>
                  </div>
                  {domains.length > 0 ? (
                    <ul
                      aria-label="Allowed domains"
                      className="flex flex-col gap-1"
                    >
                      {domains.map((domain) => (
                        <li
                          key={domain}
                          className="flex h-8 items-center justify-between gap-2 rounded-sm bg-muted px-2 text-body text-foreground"
                        >
                          <span className="truncate font-mono text-code-sm">
                            {domain}
                          </span>
                          <Button
                            variant="ghost"
                            size="small"
                            shape="square"
                            aria-label={`Remove ${domain}`}
                            onClick={() =>
                              setDomains((current) =>
                                current.filter((item) => item !== domain)
                              )
                            }
                          >
                            <X aria-hidden="true" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            </>
          ) : (
            <>
              <header className="flex flex-col gap-1">
                <h1 className="text-heading text-foreground">Credentials</h1>
                <p className="text-body text-muted-foreground">
                  Let agents and gateways connect to the Mintlify MCP without
                  signing in. Secrets are shown once.
                </p>
              </header>
              <div className="overflow-hidden rounded-lg border border-border bg-card shadow-weak">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
                  <span className="text-label text-foreground">
                    {credentials.length} active credential
                    {credentials.length === 1 ? "" : "s"}
                  </span>
                  <Button
                    variant="secondary"
                    size="base"
                    onClick={handleCreateCredential}
                  >
                    <Plus aria-hidden="true" />
                    Create credential
                  </Button>
                </div>
                {credentials.length === 0 ? (
                  <McpCredentialsEmptyState />
                ) : (
                  <ul
                    aria-label="Active credentials"
                    className="flex flex-col divide-y divide-border"
                  >
                    {credentials.map((credential) => (
                      <li
                        key={credential.id}
                        className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
                      >
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <span className="text-label text-foreground">
                            {credential.name}
                          </span>
                          <code className="font-mono text-code-sm text-muted-foreground">
                            {credential.secret}
                          </code>
                        </div>
                        <Badge variant="info" size="small">
                          Shown once
                        </Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export {
  McpConfigScreen,
  McpCredentialsEmptyState,
}
