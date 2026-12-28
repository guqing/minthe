"use client"

import { Badge } from "@minthe-ui/ui/badge";
import { Changelog } from "@minthe-ui/ui/changelog";
import { Tooltip } from "@minthe-ui/ui/tooltip";

const MONTHS = [
  {
    count: "2",
    label: "2 updates in October 2026",
    title: "October 2026, 2 updates",
    updates: [
      {
        date: "October 21, 2026",
        dateTime: "2026-10-21",
        description: "Long lines no longer scroll sideways.",
        id: "v2-3-4",
        title: "Wider code blocks",
      },
      {
        date: "October 14, 2026",
        dateTime: "2026-10-14",
        description: "New pages appear in search within a minute.",
        id: "v2-3-2",
        title: "Faster search",
      },
    ],
  },
  {
    count: "1",
    label: "1 update in September 2026",
    title: "September 2026, 1 update",
    updates: [
      {
        date: "September 24, 2026",
        dateTime: "2026-09-24",
        description: "Upload your own fonts in settings.",
        id: "v2-3-0",
        title: "Custom fonts",
      },
    ],
  },
];

const MonthsExample = () => (
  <div className="folium w-full">
    <Changelog.Root>
      {MONTHS.map((month) => (
        <Changelog.Month key={month.title}>
          <Changelog.MonthTitle>
            <h2>{month.title}</h2>
          </Changelog.MonthTitle>
          <Changelog.Marker>
            <Tooltip.Root>
              <Tooltip.Trigger
                render={
                  <Badge size="inline" type="color">
                    {month.count}
                  </Badge>
                }
              />
              <Tooltip.Portal>
                <Tooltip.Positioner>
                  <Tooltip.Popup>
                    <Tooltip.Description>{month.label}</Tooltip.Description>
                  </Tooltip.Popup>
                </Tooltip.Positioner>
              </Tooltip.Portal>
            </Tooltip.Root>
          </Changelog.Marker>
          {month.updates.map((update) => (
            <Changelog.Entry id={update.id} key={update.id}>
              <Changelog.Header>
                <Changelog.Title>
                  <h3>{update.title}</h3>
                </Changelog.Title>
              </Changelog.Header>
              <Changelog.Date dateTime={update.dateTime}>
                {update.date}
              </Changelog.Date>
              <Changelog.Body>
                <p>{update.description}</p>
              </Changelog.Body>
            </Changelog.Entry>
          ))}
        </Changelog.Month>
      ))}
    </Changelog.Root>
  </div>
);

export default MonthsExample;
