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

export function ChangelogDefaultDemo() {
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
          </ChangelogContent>
        </ChangelogEntry>
      </Changelog>
    </div>
  )
}
