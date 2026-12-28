import {
  Changelog,
  ChangelogContent,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogTitle,
  ChangelogVersion,
} from "@minthe-ui/ui/changelog"
import { DocsPageShell } from "@/components/docs-page-shell"
import { Heading } from "@/components/docs-heading"
import { PageHeader } from "@/components/page-header"
import { PrevNext } from "@/components/prev-next"
import { changelogSections } from "@/content/page-sections"
import {
  changelogDescription,
  changelogEntries,
} from "@/content/reference-content"

export const metadata = {
  title: "Changelog — Minthe",
  description: changelogDescription,
}

export default function ChangelogPage() {
  return (
    <DocsPageShell toc={[...changelogSections]}>
      <PageHeader
        eyebrow="Get started"
        title="Changelog"
        description={changelogDescription}
        copyPage={{
          markdownUrl: "/docs/changelog.md",
          pageUrl: "/docs/changelog",
        }}
      />

      <section className="flex flex-col gap-4">
        <Heading as="h2" id="entries">
          Entries
        </Heading>
        <Changelog className="max-w-3xl">
          {changelogEntries.map((entry) => (
            <ChangelogEntry key={entry.version}>
              <ChangelogHeader>
                <ChangelogVersion>{entry.version}</ChangelogVersion>
                <ChangelogDate dateTime={entry.dateTime}>
                  {entry.dateLabel}
                </ChangelogDate>
              </ChangelogHeader>
              <ChangelogTitle>{entry.title}</ChangelogTitle>
              <ChangelogContent>
                {entry.body.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </ChangelogContent>
            </ChangelogEntry>
          ))}
        </Changelog>
      </section>

      <PrevNext
        prev={{ title: "For agents", href: "/docs/get-started/for-agents" }}
        next={{ title: "Registry", href: "/docs/settings/registry" }}
      />
    </DocsPageShell>
  )
}
