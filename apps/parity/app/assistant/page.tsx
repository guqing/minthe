import Link from "next/link"
import { HelpCircle, Mail } from "lucide-react"
import { Badge } from "@minthe/ui/badge"
import { Button } from "@minthe/ui/button"
import { Card } from "@minthe/ui/card"
import { Field, FieldLabel } from "@minthe/ui/field"
import { Input } from "@minthe/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@minthe/ui/select"
import { Switch } from "@minthe/ui/switch"
import { Textarea } from "@minthe/ui/textarea"
import { AssistantSidebar } from "@/components/nav-sidebars"
import { ParityShell } from "@/components/parity-shell"
import { TopBar } from "@/components/top-bar"
import { TrialBanner } from "@/components/trial-banner"

const supportChannels = {
  email: "Email",
  "contact-form": "Contact form",
  both: "Email and contact form",
}

export default function AssistantPage() {
  return (
    <ParityShell sidebar={<AssistantSidebar />}>
      <TopBar breadcrumbs={[{ label: "Products" }, { label: "Assistant" }]} />
      <TrialBanner
        title="Assistant is available as a trial."
        description="You have 100% of your free credits left, available until November 26, 2026."
      />
      <main className="min-h-0 flex-1 overflow-y-auto bg-background">
        <div className="mx-auto flex w-full max-w-[800px] flex-col gap-6 px-4 pt-6 pb-10">
          <Card className="flex-row items-center justify-between gap-4 p-4 shadow-weak">
            <div className="flex min-w-0 flex-col gap-1">
              <div className="flex items-center gap-2">
                <h1 className="text-body-lg-strong text-foreground">
                  Assistant
                </h1>
                <Badge variant="success" size="small">
                  Enabled
                </Badge>
              </div>
              <p className="text-body text-muted-foreground">
                AI chat on your docs site that answers reader questions using
                your content.
              </p>
            </div>
            <Switch aria-label="Enable Assistant" defaultChecked />
          </Card>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-4">
              <h2 className="text-body text-muted-foreground">
                Response handling
              </h2>
              <Link
                href="/assistant"
                className="inline-flex items-center gap-1 text-body text-foreground underline-offset-4 outline-none hover:underline focus-visible:shadow-focus-ring"
              >
                Learn more
                <HelpCircle className="size-3.5 text-icon" aria-hidden="true" />
              </Link>
            </div>

            <Card className="gap-0 p-0 shadow-weak">
              <div className="flex flex-col gap-4 p-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-body-lg-strong text-foreground">
                      Assistant Routing
                    </h3>
                    <Badge variant="secondary" size="small">
                      Recommended
                    </Badge>
                  </div>
                  <p className="text-body text-muted-foreground">
                    Enable assistant to prompt users to contact your support and
                    sales team.
                  </p>
                </div>

                <Field>
                  <FieldLabel htmlFor="assistant-support-channel">
                    Support
                  </FieldLabel>
                  <Select
                    items={supportChannels}
                    defaultValue="email"
                    name="support-channel"
                  >
                    <SelectTrigger id="assistant-support-channel">
                      <span className="flex items-center gap-2">
                        <Mail
                          className="size-4 text-icon"
                          aria-hidden="true"
                        />
                        <SelectValue />
                      </span>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="contact-form">Contact form</SelectItem>
                      <SelectItem value="both">
                        Email and contact form
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <p className="flex items-center gap-1.5 text-meta-sm text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-3.5 items-center justify-center rounded-sm bg-muted text-[10px] text-icon"
                  >
                    i
                  </span>
                  Allow users to contact your support team through email.
                </p>

                <Field>
                  <FieldLabel htmlFor="assistant-support-email">
                    Support email
                  </FieldLabel>
                  <Input
                    id="assistant-support-email"
                    type="email"
                    placeholder="support@example.com"
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="assistant-sales-email">Sales</FieldLabel>
                  <Input
                    id="assistant-sales-email"
                    type="email"
                    placeholder="sales@example.com"
                  />
                </Field>

                <div className="flex justify-start">
                  <Button variant="primary" size="base" disabled>
                    Save changes
                  </Button>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4 border-t border-border p-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="text-body-lg text-foreground">Contact form</h3>
                  <p className="text-body text-muted-foreground">
                    Let the assistant show an inline contact form. When off, it
                    directs users to your support email instead.
                  </p>
                </div>
                <Switch aria-label="Contact form" />
              </div>

              <div className="flex items-start justify-between gap-4 border-t border-border p-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-body-lg text-foreground">
                      Search Domains
                    </h3>
                    <Badge variant="ghost" size="small">
                      0
                    </Badge>
                  </div>
                  <p className="text-body text-muted-foreground">
                    Configure domains to search when providing context to the
                    AI assistant.
                  </p>
                </div>
                <Switch aria-label="Search Domains" />
              </div>
            </Card>
          </div>

          <div className="flex flex-col gap-2.5">
            <h2 className="px-4 text-body text-muted-foreground">
              Bot protection
            </h2>
            <Card className="flex-row items-start justify-between gap-4 p-4 shadow-weak">
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="text-body-lg text-foreground">Bot protection</h3>
                <p className="text-body text-muted-foreground">
                  Require a verification challenge before readers can chat with
                  the assistant.
                </p>
              </div>
              <Switch aria-label="Bot protection" />
            </Card>
          </div>

          <div className="flex flex-col gap-2.5">
            <h2 className="px-4 text-body text-muted-foreground">
              Starter questions
            </h2>
            <Card className="flex flex-col gap-4 p-4 shadow-weak">
              <div className="flex flex-col gap-1">
                <h3 className="text-body-lg text-foreground">
                  Suggested questions
                </h3>
                <p className="text-body text-muted-foreground">
                  One question per line. Readers see these before they type.
                </p>
              </div>
              <Field>
                <FieldLabel htmlFor="assistant-starter-questions" className="sr-only">
                  Starter questions
                </FieldLabel>
                <Textarea
                  id="assistant-starter-questions"
                  rows={4}
                  placeholder={"How do I get started?\nWhat is the API base URL?"}
                />
              </Field>
              <div className="flex justify-start">
                <Button variant="primary" size="base" disabled>
                  Save changes
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </ParityShell>
  )
}
