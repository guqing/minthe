import {
  Bell,
  Building2,
  ChartColumn,
  CreditCard,
  FileDown,
  Gauge,
  GitBranch,
  Globe,
  History,
  KeyRound,
  LayoutGrid,
  LifeBuoy,
  Lock,
  MailPlus,
  MessageSquareText,
  Pencil,
  PencilLine,
  Plug,
  Puzzle,
  Search,
  SlidersHorizontal,
  Sparkles,
  ThumbsUp,
  User,
  Users,
  Zap,
} from "lucide-react"
import {
  Sidebar,
  SidebarLink,
  SidebarSection,
  SiteConfigCard,
} from "./sidebar"

export function PublishesSidebar() {
  return (
    <Sidebar title="Publishes">
      <SidebarLink
        href="/publishes"
        label="Overview"
        icon={<History />}
        active
      />
    </Sidebar>
  )
}

export function AnalyticsSidebar() {
  return (
    <Sidebar title="Analytics">
      <SidebarSection>
        <SidebarLink
          href="/analytics#traffic"
          label="Traffic"
          icon={<ChartColumn />}
          active
        />
        <SidebarLink
          href="/analytics#assistant"
          label="Assistant"
          icon={<Sparkles />}
        />
        <SidebarLink
          href="/analytics#search"
          label="Search"
          icon={<Search />}
        />
        <SidebarLink
          href="/analytics#automations"
          label="Automations"
          icon={<Zap />}
        />
        <SidebarLink
          href="/analytics#feedback"
          label="Feedback"
          icon={<ThumbsUp />}
        />
      </SidebarSection>
    </Sidebar>
  )
}

export function AutopilotSidebar() {
  return (
    <Sidebar
      title="Autopilot"
      badge={<span className="text-meta text-success">New</span>}
    >
      <SidebarLink
        href="/autopilot"
        label="Configure"
        icon={<SlidersHorizontal />}
        active
      />
    </Sidebar>
  )
}

export function AssistantSidebar() {
  return (
    <Sidebar title="Assistant">
      <SidebarLink
        href="/assistant"
        label="Configure"
        icon={<SlidersHorizontal />}
        active
      />
    </Sidebar>
  )
}

export function McpSidebar({
  section,
}: {
  section: "configure" | "credentials"
}) {
  return (
    <Sidebar title="MCP">
      <SidebarLink
        href="/mcp"
        label="Configure"
        icon={<Plug />}
        active={section === "configure"}
      />
      <SidebarSection label="Access">
        <SidebarLink
          href="/mcp/credentials"
          label="Credentials"
          icon={<KeyRound />}
          active={section === "credentials"}
        />
      </SidebarSection>
    </Sidebar>
  )
}

export const settingsGroups = [
  {
    label: "Project",
    items: [
      { slug: "domain", label: "Domain setup", icon: <Globe /> },
      { slug: "site", label: "Site", icon: <SlidersHorizontal /> },
      { slug: "access", label: "Access", icon: <Lock /> },
      { slug: "editor", label: "Editor", icon: <Pencil /> },
      { slug: "git", label: "Git", icon: <GitBranch /> },
    ],
  },
  {
    label: "Organization",
    items: [
      { slug: "general", label: "General", icon: <Building2 /> },
      { slug: "members", label: "Members", icon: <Users /> },
      { slug: "billing", label: "Billing", icon: <CreditCard /> },
      { slug: "usage", label: "Usage", icon: <Gauge /> },
      { slug: "support", label: "Support", icon: <LifeBuoy /> },
      { slug: "integrations", label: "Integrations", icon: <Puzzle /> },
      { slug: "skills", label: "Skills", icon: <LayoutGrid /> },
      { slug: "api-keys", label: "API keys", icon: <KeyRound /> },
      { slug: "exports", label: "Exports", icon: <FileDown /> },
    ],
  },
  {
    label: "Personal",
    items: [
      { slug: "profile", label: "Profile", icon: <User /> },
      { slug: "notifications", label: "Notifications", icon: <Bell /> },
    ],
  },
] as const

export type SettingsSlug =
  (typeof settingsGroups)[number]["items"][number]["slug"]

export function SettingsSidebar({ section }: { section: string }) {
  return (
    <Sidebar title="Settings" footer={<SiteConfigCard />}>
      {settingsGroups.map((group) => (
        <SidebarSection key={group.label} label={group.label}>
          {group.items.map((item) => (
            <SidebarLink
              key={item.slug}
              href={`/settings/${item.slug}`}
              label={item.label}
              icon={item.icon}
              active={section === item.slug}
            />
          ))}
        </SidebarSection>
      ))}
    </Sidebar>
  )
}

const inboxItems = [
  { section: "all", label: "All", icon: <History /> },
  { section: "suggestion", label: "Suggestions", icon: <PencilLine /> },
  { section: "comment", label: "Comments", icon: <MessageSquareText /> },
  { section: "request", label: "Requests & invites", icon: <MailPlus /> },
  { section: "verification", label: "Verification", icon: <Lock /> },
] as const

export type InboxSection = (typeof inboxItems)[number]["section"]

export function InboxSidebar({ section }: { section: InboxSection }) {
  return (
    <Sidebar title="Inbox">
      <SidebarSection>
        {inboxItems.map((item) => (
          <SidebarLink
            key={item.section}
            href={`/inbox?section=${item.section}`}
            label={item.label}
            icon={item.icon}
            active={section === item.section}
          />
        ))}
      </SidebarSection>
    </Sidebar>
  )
}
