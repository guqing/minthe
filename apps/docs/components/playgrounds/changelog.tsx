"use client"

import {
  Changelog,
  ChangelogBody,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogTitle,
  ChangelogVersion,
} from "@minthe/ui/changelog"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import {
  Changelog,
  ChangelogBody,
  ChangelogDate,
  ChangelogEntry,
  ChangelogHeader,
  ChangelogTitle,
  ChangelogVersion,
} from "@minthe/ui/changelog";

<div className="folium w-full max-w-144">
  <Changelog>
    <ChangelogEntry id="v2-3-4">
      <ChangelogHeader>
        <ChangelogTitle>
          <h2>Wider code blocks</h2>
        </ChangelogTitle>
        <ChangelogVersion>v2.3.4</ChangelogVersion>
      </ChangelogHeader>
      <ChangelogDate dateTime="2026-10-21">October 21, 2026</ChangelogDate>
      <ChangelogBody>
        <p>
          Long lines now wrap, so you can read a whole snippet without
          scrolling sideways.
        </p>
      </ChangelogBody>
    </ChangelogEntry>
    <ChangelogEntry id="v2-3-2">
      <ChangelogHeader>
        <ChangelogTitle>
          <h2>Faster search</h2>
        </ChangelogTitle>
        <ChangelogVersion>v2.3.2</ChangelogVersion>
      </ChangelogHeader>
      <ChangelogDate dateTime="2026-10-14">October 14, 2026</ChangelogDate>
      <ChangelogBody>
        <p>
          New and edited pages show up in search results within a minute of
          publishing.
        </p>
      </ChangelogBody>
    </ChangelogEntry>
  </Changelog>
</div>`

export function ChangelogPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="Changelog playground preview"
      language="tsx"
      code={code}
      preview={
        <div className="folium w-full max-w-144">
          <Changelog>
            <ChangelogEntry id="v2-3-4">
              <ChangelogHeader>
                <ChangelogTitle>
                  <h2>Wider code blocks</h2>
                </ChangelogTitle>
                <ChangelogVersion>v2.3.4</ChangelogVersion>
              </ChangelogHeader>
              <ChangelogDate dateTime="2026-10-21">
                October 21, 2026
              </ChangelogDate>
              <ChangelogBody>
                <p>
                  Long lines now wrap, so you can read a whole snippet without
                  scrolling sideways.
                </p>
              </ChangelogBody>
            </ChangelogEntry>
            <ChangelogEntry id="v2-3-2">
              <ChangelogHeader>
                <ChangelogTitle>
                  <h2>Faster search</h2>
                </ChangelogTitle>
                <ChangelogVersion>v2.3.2</ChangelogVersion>
              </ChangelogHeader>
              <ChangelogDate dateTime="2026-10-14">
                October 14, 2026
              </ChangelogDate>
              <ChangelogBody>
                <p>
                  New and edited pages show up in search results within a minute
                  of publishing.
                </p>
              </ChangelogBody>
            </ChangelogEntry>
          </Changelog>
        </div>
      }
    />
  )
}
