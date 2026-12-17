"use client"

import { Badge } from "@minthe/ui/badge"
import {
  Changelog,
  ChangelogBody,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogTags,
  ChangelogTitle,
  ChangelogVersion,
} from "@minthe/ui/changelog"

export function ChangelogRichBodyDemo() {
  return (
    <div className="folium w-full">
      <Changelog>
        <ChangelogEntry id="v2-4-0">
          <ChangelogHeader>
            <ChangelogTitle>
              <h2>File attachments</h2>
            </ChangelogTitle>
            <ChangelogVersion>v2.4.0</ChangelogVersion>
            <ChangelogTags>
              <Badge variant="secondary" size="small">
                Assistant
              </Badge>
            </ChangelogTags>
          </ChangelogHeader>
          <ChangelogDate dateTime="2026-10-28">October 28, 2026</ChangelogDate>
          <ChangelogBody>
            <p>Readers can attach PDFs and images.</p>
            <img
              alt="Mint leaves on a dark background"
              height={768}
              loading="lazy"
              src="/changelog/mint-leaves.jpg"
              width={1376}
            />
            <ul>
              <li>Up to five files per message.</li>
              <li>Up to 20 MB each.</li>
            </ul>
          </ChangelogBody>
        </ChangelogEntry>
        <ChangelogEntry id="week-42">
          <ChangelogHeader>
            <ChangelogTitle>
              <h2>Smaller fixes</h2>
            </ChangelogTitle>
          </ChangelogHeader>
          <ChangelogDate>Week 42</ChangelogDate>
          <ChangelogBody>
            <p>Tables keep their header row when printed.</p>
          </ChangelogBody>
        </ChangelogEntry>
      </Changelog>
    </div>
  )
}
