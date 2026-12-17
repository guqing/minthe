"use client"

import { Highlight } from "@minthe/ui/highlight"
import {
  Changelog,
  ChangelogContent,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogTitle,
  ChangelogVersion,
} from "@minthe/ui/changelog"

export function ChangelogBreakingChangeReleaseDemo() {
  return (
    <div className="w-full max-w-xl">
      <Changelog>
        <ChangelogEntry>
          <ChangelogHeader>
            <ChangelogVersion>v2.0.0</ChangelogVersion>
            <ChangelogDate dateTime="2027-01-15">
              January 15, 2027
            </ChangelogDate>
          </ChangelogHeader>
          <ChangelogTitle>Breaking changes</ChangelogTitle>
          <ChangelogContent>
            <p>
              Legacy props were removed.{" "}
              <Highlight color="destructive" background="destructive">
                Migrate before v2
              </Highlight>{" "}
              by following the upgrade guide.
            </p>
          </ChangelogContent>
        </ChangelogEntry>
      </Changelog>
    </div>
  )
}
