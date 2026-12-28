import {
  Calendar,
  Check,
  ChevronsUpDown,
  Ellipsis,
  Inbox as InboxIcon,
  MailPlus,
  MessageSquareText,
  PencilLine,
} from "lucide-react"
import { Button } from "@minthe-ui/ui/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@minthe-ui/ui/segmented-control"
import { InboxSidebar, type InboxSection } from "@/components/nav-sidebars"
import { ParityShell } from "@/components/parity-shell"
import { TopBar } from "@/components/top-bar"

type SectionConfig = {
  label: string
  title: string
  description: string
  filters: string[]
  icon: React.ReactNode
}

const sections: Record<InboxSection, SectionConfig> = {
  all: {
    label: "All",
    title: "Nothing needs your attention",
    description:
      "Comments, suggestions, requests and invitations that need you arrive here.",
    filters: ["Unread", "Read"],
    icon: <InboxIcon className="size-4" aria-hidden="true" />,
  },
  suggestion: {
    label: "Suggestions",
    title: "No suggestions right now",
    description:
      "Suggestions from the agent and from people will show up here.",
    filters: ["All", "From the agent", "From people"],
    icon: <PencilLine className="size-4" aria-hidden="true" />,
  },
  comment: {
    label: "Comments",
    title: "No comments right now",
    description: "Comments and mentions on your pages will show up here.",
    filters: ["All", "Mentions", "On my pages"],
    icon: <MessageSquareText className="size-4" aria-hidden="true" />,
  },
  request: {
    label: "Requests & invites",
    title: "No requests or invites right now",
    description:
      "Access requests and invitations to review or edit will show up here.",
    filters: ["All", "Requests", "Invites"],
    icon: <MailPlus className="size-4" aria-hidden="true" />,
  },
  verification: {
    label: "Verification",
    title: "No verification updates right now",
    description:
      "Pages that need verification or were verified will show up here.",
    filters: ["For me", "Outdated", "Needs verification", "Verified"],
    icon: <Check className="size-4" aria-hidden="true" />,
  },
}

function resolveSection(value: string | undefined): InboxSection {
  return value && value in sections ? (value as InboxSection) : "all"
}

export default async function InboxPage({
  searchParams,
}: {
  searchParams: Promise<{ section?: string }>
}) {
  const params = await searchParams
  const section = resolveSection(params.section)
  const config = sections[section]

  return (
    <ParityShell sidebar={<InboxSidebar section={section} />}>
      <TopBar breadcrumbs={[{ label: "Inbox" }, { label: config.label }]} />
      <main className="min-h-0 flex-1 overflow-y-auto bg-background">
        <div className="mx-auto flex w-full max-w-[800px] flex-col px-4 pt-6 pb-8">
          <div className="flex items-center justify-between gap-4">
            <SegmentedControl
              key={section}
              defaultValue={[config.filters[0]]}
              aria-label={`${config.label} filters`}
            >
              {config.filters.map((filter) => (
                <SegmentedControlItem key={filter} value={filter}>
                  {filter}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="base">
                <Calendar aria-hidden="true" />
                Last 30 days
                <ChevronsUpDown className="text-icon" aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="base"
                shape="square"
                aria-label="More options"
                title="More options"
              >
                <Ellipsis aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="mt-20 flex flex-col items-center gap-2 px-4 text-center">
            <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-icon shadow-weak">
              {config.icon}
            </span>
            <h1 className="mt-1 text-label text-foreground">{config.title}</h1>
            <p className="max-w-md text-body text-muted-foreground">
              {config.description}
            </p>
          </div>
        </div>
      </main>
    </ParityShell>
  )
}
