import { ChangelogMonthsDemo } from "@/components/examples/changelog/months"
import { ChangelogRichBodyDemo } from "@/components/examples/changelog/rich-body"
import { exampleSources } from "@/components/examples/generated-sources"
import { ChangelogPlayground } from "@/components/playgrounds/changelog"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "changelog",
  title: "Changelog",
  description:
    "A timeline of release notes. A date column sits beside a rail with a dot per entry, and a month count is pinned to the rail at each month's first entry. Each entry has a title, a version label, tag badges at the end of the row, and a rich body.",
  group: "Components",
  playground: <ChangelogPlayground />,
  examples: [
    {
      id: "months",
      title: "Grouped by month",
      description:
        "Entries grouped by month. The month count sits on the rail with a tooltip, and the month heading is there for screen readers.",
      render: <ChangelogMonthsDemo />,
      code: exampleSources["changelog/months"],
    },
    {
      id: "rich-body",
      title: "Rich body without months",
      description:
        "Without months, the rail runs through every entry. The body takes paragraphs, images, and lists, and a date without dateTime renders as a plain label.",
      render: <ChangelogRichBodyDemo />,
      code: exampleSources["changelog/rich-body"],
    },
  ],
  anatomy: `<Changelog>
  <ChangelogMonth>
    <ChangelogMonthTitle>
      <h2>October 2026, 7 updates</h2>
    </ChangelogMonthTitle>
    <ChangelogMarker>
      <Tooltip>
        <TooltipTrigger render={<Badge variant="secondary" size="small" />}>
          7
        </TooltipTrigger>
        <TooltipContent>7 updates in October 2026</TooltipContent>
      </Tooltip>
    </ChangelogMarker>
    <ChangelogEntry id="v2-4-0">
      <ChangelogHeader>
        <ChangelogTitle>
          <h3>File attachments in the assistant</h3>
        </ChangelogTitle>
        <ChangelogVersion>v2.4.0</ChangelogVersion>
        <ChangelogTags>
          <Badge variant="secondary" size="small">Assistant</Badge>
          <Badge variant="secondary" size="small">API</Badge>
        </ChangelogTags>
      </ChangelogHeader>
      <ChangelogDate dateTime="2026-10-28">October 28, 2026</ChangelogDate>
      <ChangelogBody>
        <p>Readers can now attach PDFs, images, and Markdown files.</p>
        <img alt="…" src="…" />
      </ChangelogBody>
    </ChangelogEntry>
  </ChangelogMonth>
</Changelog>`,
  props: [
    {
      part: "Date",
      props: [
        {
          name: "dateTime",
          type: "string",
          description:
            'An ISO date. Renders a time element; without it, a span, for labels such as "Week 42".',
        },
      ],
    },
    {
      part: "Entry",
      props: [
        {
          name: "id",
          type: "string",
          description:
            "The deep-link target, such as #v2-4-0. Lands below the sticky offset.",
        },
      ],
    },
  ],
  stylingHooks: [
    { name: "changelog", description: "Root timeline." },
    { name: "changelog-month", description: "Optional month section." },
    { name: "changelog-month-title", description: "Visually hidden month heading." },
    { name: "changelog-marker", description: "Month count pinned to the rail." },
    { name: "changelog-entry", description: "One release entry." },
    { name: "changelog-date", description: "Date column and rail dot." },
    { name: "changelog-header", description: "Title, version, and tags row." },
    { name: "changelog-title", description: "Entry title." },
    { name: "changelog-version", description: "Version label." },
    { name: "changelog-tags", description: "Tag badges." },
    { name: "changelog-body", description: "Rich body content." },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: [],
      },
    ],
  },
  gotchas: [
    "Put Header before Date in the markup. The grid shows the date first anyway, and screen readers hear the heading first.",
    "Headings are yours: an h2 in MonthTitle and an h3 in each Title. Without months, use h2 titles.",
    "MonthTitle is visually hidden and Marker is aria-hidden, so put the count in the MonthTitle text too.",
    "Each Month with a Marker adds a 36px gutter at its inline start. To line the content column up with a page column, pull Root out by 236px on wide screens (lg:-ms-59).",
    "Below a 36rem container width, the date moves above the title, tags take their own row, and the Marker and its gutter are hidden. Dates and the marker float only above that width, and never in print.",
    "A month with one entry has no rail. A Month with no Entry hides itself, so filtering can leave empty months in place; show your own empty message outside Root.",
    "Body is a Folium flow slot, so blocks follow Folium spacing inside .folium.",
    "For a self link, put an a href=\"#id\" inside the title heading. It keeps the title color, like a heading anchor.",
    "Keep date labels to one line in the two-column layout (160px column). A wrapping last date parks higher than the marker.",
    "Sticky offset is var(--changelog-sticky-top, var(--header-height, 0px)) + 1rem. Set --header-height on html, or --changelog-sticky-top on Root or an ancestor; deep links use the same offset.",
    "Paginate long changelogs: every floating date is a sticky element, and WebKit costs about 16ms per scroll step on a 1,000-entry page. Keep one tooltip per month, never per entry, inside one TooltipProvider.",
    "Do not add content-visibility to entries; it shifts content while scrolling up in WebKit and Firefox.",
  ],
})
