import { Button } from "@minthe-ui/ui/button"
import { Card } from "@minthe-ui/ui/card"
import { AutopilotSidebar } from "@/components/nav-sidebars"
import { ParityShell } from "@/components/parity-shell"
import { TopBar } from "@/components/top-bar"
import { TrialBanner } from "@/components/trial-banner"

export default function AutopilotPage() {
  return (
    <ParityShell sidebar={<AutopilotSidebar />}>
      <TopBar breadcrumbs={[{ label: "Products" }, { label: "Autopilot" }]} />
      <TrialBanner
        title="Autopilot is available as a trial."
        description="You have 100% of your free credits left, available until November 26, 2026."
      />
      <main className="min-h-0 flex-1 overflow-y-auto bg-background">
        <div className="flex justify-center px-4 pt-20 pb-10">
          <Card className="w-[320px] gap-0 p-1.5 shadow-weak">
            <div
              aria-hidden="true"
              className="flex h-[168px] flex-col items-center justify-center gap-2.5 rounded-md border border-border bg-muted p-4"
            >
              <div className="flex h-7 w-40 items-center gap-2 rounded-md bg-card px-2 shadow-weak">
                <span className="size-3 rounded-sm bg-brand" />
                <span className="size-3 rounded-sm bg-brand/60" />
                <span className="h-2 flex-1 rounded-sm bg-muted" />
              </div>
              <div className="flex h-8 w-48 items-center gap-2 rounded-md bg-card px-2 shadow-weak">
                <span className="size-3 rounded-full border border-border bg-muted" />
                <span className="h-3 w-8 rounded-sm bg-primary" />
                <span className="h-2 flex-1 rounded-sm bg-muted" />
              </div>
              <div className="flex w-56 flex-col gap-1.5 rounded-md bg-card p-2 shadow-weak">
                <span className="h-2 w-32 rounded-full bg-muted" />
                <span className="h-2 w-44 rounded-full bg-muted" />
                <span className="h-2 w-36 rounded-full bg-muted" />
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 px-3 pt-5 pb-3 text-center">
              <h1 className="text-heading-sm text-foreground">
                Connect your repository
              </h1>
              <p className="text-body-lg text-muted-foreground">
                Connect your repository to enable Autopilot.
              </p>
              <Button variant="primary" size="base" className="mt-2 w-full">
                Connect repository
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </ParityShell>
  )
}
