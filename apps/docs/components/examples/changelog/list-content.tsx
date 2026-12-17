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

export function ChangelogListContentDemo() {
  return (
    <div className="w-full max-w-xl">
      <Changelog>
        <ChangelogEntry>
          <ChangelogHeader>
            <ChangelogVersion>v1.3.0</ChangelogVersion>
            <ChangelogDate dateTime="2027-01-10">
              January 10, 2027
            </ChangelogDate>
          </ChangelogHeader>
          <ChangelogTitle>Media components</ChangelogTitle>
          <ChangelogContent>
            <p>This release adds built-in media helpers:</p>
            <ul className="list-disc pl-5">
              <li>Zoomable Image and Mermaid diagrams.</li>
              <li>Click-to-load Video embeds.</li>
              <li>Formula cards with parse fallbacks.</li>
            </ul>
          </ChangelogContent>
        </ChangelogEntry>
      </Changelog>
    </div>
  )
}
