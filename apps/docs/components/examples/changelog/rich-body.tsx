"use client"

import { Badge } from "@minthe-ui/ui/badge";
import { Changelog } from "@minthe-ui/ui/changelog";

const RichBodyExample = () => (
  <div className="folium w-full">
    <Changelog.Root>
      <Changelog.Entry id="v2-4-0">
        <Changelog.Header>
          <Changelog.Title>
            <h2>File attachments</h2>
          </Changelog.Title>
          <Changelog.Version>v2.4.0</Changelog.Version>
          <Changelog.Tags>
            <Badge size="inline" type="color">
              Assistant
            </Badge>
          </Changelog.Tags>
        </Changelog.Header>
        <Changelog.Date dateTime="2026-10-28">October 28, 2026</Changelog.Date>
        <Changelog.Body>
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
        </Changelog.Body>
      </Changelog.Entry>
      <Changelog.Entry id="week-42">
        <Changelog.Header>
          <Changelog.Title>
            <h2>Smaller fixes</h2>
          </Changelog.Title>
        </Changelog.Header>
        <Changelog.Date>Week 42</Changelog.Date>
        <Changelog.Body>
          <p>Tables keep their header row when printed.</p>
        </Changelog.Body>
      </Changelog.Entry>
    </Changelog.Root>
  </div>
);

export default RichBodyExample;
