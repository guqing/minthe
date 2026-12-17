import { PaginationPlayground } from "@/components/playgrounds/pagination"
import { PaginationButtonsDemo } from "@/components/examples/pagination/buttons"
import { PaginationLinksDemo } from "@/components/examples/pagination/links"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "pagination",
  title: "Pagination",
  description:
    "A pager for a long list: a live count and numbered pages with previous and next buttons.",
  group: "Components",
  playground: <PaginationPlayground />,
  examples: [
    {
      id: "buttons",
      title: "Buttons",
      description:
        "Buttons for in-place state. `Pagination.Status` announces the new range each time the page changes.",
      render: <PaginationButtonsDemo />,
      code: exampleSources["pagination/buttons"],
    },
    {
      id: "links",
      title: "Links",
      description:
        "When every page has its own URL, render links so middle-click and Copy link address work. Ellipses fill the gaps.",
      render: <PaginationLinksDemo />,
      code: exampleSources["pagination/links"],
    },
  ],
  anatomy: `<Pagination aria-label="Changelog pages">
  <PaginationStatus>Showing 51 to 100 of 248 updates</PaginationStatus>
  <PaginationList>
    <PaginationItem>
      <PaginationPrevious
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        <ChevronLeft />
      </PaginationPrevious>
    </PaginationItem>
    {paginationItems({ count, page }).map((entry) => (
      <PaginationItem key={entry}>
        {typeof entry === "number" ? (
          <PaginationPage
            aria-label={\`Page \${entry}\`}
            current={entry === page}
            onClick={() => setPage(entry)}
          >
            {entry}
          </PaginationPage>
        ) : (
          <PaginationEllipsis>…</PaginationEllipsis>
        )}
      </PaginationItem>
    ))}
    <PaginationItem>
      <PaginationNext
        aria-label="Next page"
        disabled={page === count}
        onClick={() => setPage(page + 1)}
      >
        <ChevronRight />
      </PaginationNext>
    </PaginationItem>
  </PaginationList>
</Pagination>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "aria-label",
          required: true,
          type: "string",
          description:
            "Required in practice, not by type. `Root` is a ` ` landmark.",
        },
      ],
    },
    {
      part: "Page",
      props: [
        {
          name: "current",
          type: "boolean",
          default: "false",
          description: 'Sets `aria-current="page"` and the filled look.',
        },
      ],
    },
    {
      part: "paginationItems",
      props: [
        {
          name: "page, count",
          required: true,
          type: "number",
          description:
            "`page` is one-based and clamped to `1`–`count` . The data table's `page` is zero-based.",
        },
        {
          name: "siblings",
          type: "number",
          default: "1",
          description: "Pages shown on each side of the current one.",
        },
        {
          name: "boundaries",
          type: "number",
          default: "1",
          description: "Pages always shown at each end. Clamped to at least `1` .",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "disabled",
          type: "boolean",
          description: "Stays focusable and is announced as disabled.",
          default: "Page",
        },
        {
          name: "render",
          type: "ReactElement | function",
          description:
            "Use `render={ }` with `nativeButton={false}` for real links.",
          default: "Page",
        },
        {
          name: "nativeButton",
          type: "boolean",
          default: "true",
          description: "Set `false` when `render` is not a ` ` .",
        },
      ],
    },
  ],
  lintContract: {
    intro:
      "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["w-*", "min-w-*", "max-w-*", "m-*", "order-*", "self-*", "col-*"],
        lookWith: [""],
      },
    ],
  },
  gotchas: [
    "`List` stays on one line, so `Previous` and `Next` never wrap away from the pages. With the defaults it needs about 290px; in a narrower container pass `siblings: 0` (about 220px).",
    "`Status` is a polite live region; update its text when the page or filters change, and keep it short.",
    "`Ellipsis` is hidden from assistive technology; pass `…` as its child.",
    "Use links (`render={<a href=\"?page=2\" />}`) when every page has its own URL, and buttons for in-place state.",
    "Hide the pager yourself when everything fits on one page. It hides itself in print.",
  ],
  patterns: [
    {
      title: "Links that keep the page in the URL",
      code: `<PaginationPage
  current={entry === page}
  nativeButton={false}
  render={<a href={\`?page=\${entry}\`} />}
>
  {entry}
</PaginationPage>`,
    },
  ],
})
