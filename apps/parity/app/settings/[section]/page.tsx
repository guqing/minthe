import { notFound } from "next/navigation"
import {
  AccessSettings,
  ApiKeysSettings,
  BillingSettings,
  DomainSettings,
  NotificationsSettings,
  PlaceholderSettings,
  SiteSettings,
} from "@/components/settings-pages"
import { SettingsSidebar } from "@/components/nav-sidebars"
import { ParityShell } from "@/components/parity-shell"
import { TopBar } from "@/components/top-bar"

type SettingsRoute = {
  group: "Project" | "Organization" | "Personal"
  title: string
}

const settingsRoutes: Record<string, SettingsRoute> = {
  domain: { group: "Project", title: "Domain setup" },
  site: { group: "Project", title: "Site" },
  access: { group: "Project", title: "Access" },
  editor: { group: "Project", title: "Editor" },
  git: { group: "Project", title: "Git" },
  general: { group: "Organization", title: "General" },
  members: { group: "Organization", title: "Members" },
  billing: { group: "Organization", title: "Billing" },
  usage: { group: "Organization", title: "Usage" },
  support: { group: "Organization", title: "Support" },
  integrations: { group: "Organization", title: "Integrations" },
  skills: { group: "Organization", title: "Skills" },
  "api-keys": { group: "Organization", title: "API keys" },
  exports: { group: "Organization", title: "Exports" },
  profile: { group: "Personal", title: "Profile" },
  notifications: { group: "Personal", title: "Notifications" },
}

const placeholders: Record<string, string> = {
  editor: "Default editor behavior and publishing preferences.",
  git: "Connect a GitHub or GitLab repository to sync your docs.",
  general: "Organization name, contacts and danger zone settings.",
  members: "Invite teammates and manage organization roles.",
  usage: "Organization usage overview, credit packages and activity log.",
  support: "Open a support case and review previous cases.",
  integrations: "Connect Slack, analytics and other tools to your site.",
  skills: "Agent skills available to your organization and personal account.",
  exports: "Export your documentation as a single PDF.",
  profile: "Your personal profile and account preferences.",
}

function SettingsBody({ section }: { section: string }) {
  switch (section) {
    case "domain":
      return <DomainSettings />
    case "site":
      return <SiteSettings />
    case "access":
      return <AccessSettings />
    case "billing":
      return <BillingSettings />
    case "api-keys":
      return <ApiKeysSettings />
    case "notifications":
      return <NotificationsSettings />
    default: {
      const route = settingsRoutes[section]
      return (
        <PlaceholderSettings
          title={route.title}
          description={placeholders[section] ?? route.title}
        />
      )
    }
  }
}

export default async function SettingsSectionPage({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  const { section } = await params
  const route = settingsRoutes[section]
  if (!route) notFound()

  return (
    <ParityShell sidebar={<SettingsSidebar section={section} />}>
      <TopBar
        breadcrumbs={[{ label: route.group }, { label: route.title }]}
      />
      <main className="min-h-0 flex-1 overflow-y-auto bg-background">
        <SettingsBody section={section} />
      </main>
    </ParityShell>
  )
}
