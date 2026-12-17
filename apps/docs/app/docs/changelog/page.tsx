import { Badge } from "@minthe/ui/badge"
import {
  Changelog,
  ChangelogContent,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogTitle,
  ChangelogVersion,
} from "@minthe/ui/changelog"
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
    <article className="flex flex-col gap-8 pb-16">
      <header className="flex flex-col gap-3">
        <Badge variant="secondary" size="small">
          Getting started
        </Badge>
        <h1 className="text-title">Changelog</h1>
        <p className="max-w-2xl text-body-lg text-muted-foreground">
          {changelogDescription}
        </p>
      </header>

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
    </article>
  )
}
