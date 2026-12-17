"use client"

import {
  Changelog,
  ChangelogContent,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogTitle,
  ChangelogVersion,
} from "@minthe/ui/changelog"

export function ChangelogTimelineDemo() {
  return (
    <div className="w-full max-w-xl">
      <Changelog>
        <ChangelogEntry>
          <ChangelogHeader>
            <ChangelogVersion>v1.2.0</ChangelogVersion>
            <ChangelogDate dateTime="2026-12-01">
              December 1, 2026
            </ChangelogDate>
          </ChangelogHeader>
          <ChangelogTitle>Content UI components</ChangelogTitle>
          <ChangelogContent>
            <p>Added Alert, Card, Avatar and the content primitives.</p>
            <p>All components use the Mentha semantic tokens.</p>
          </ChangelogContent>
        </ChangelogEntry>
        <ChangelogEntry>
          <ChangelogHeader>
            <ChangelogVersion>v1.1.0</ChangelogVersion>
            <ChangelogDate dateTime="2026-11-01">
              November 1, 2026
            </ChangelogDate>
          </ChangelogHeader>
          <ChangelogTitle>Navigation shell</ChangelogTitle>
          <ChangelogContent>
            <p>Introduced the docs tree and sidebar layout.</p>
          </ChangelogContent>
        </ChangelogEntry>
      </Changelog>
    </div>
  )
}
