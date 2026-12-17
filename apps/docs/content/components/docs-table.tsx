import { DocsTablePlayground } from "@/components/playgrounds/docs-table"
import { DocsTablePlansDemo } from "@/components/examples/docs-table/plans"
import { DocsTableGridDemo } from "@/components/examples/docs-table/grid"
import { DocsTablePaginationDemo } from "@/components/examples/docs-table/pagination"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "docs-table",
  title: "Docs table",
  description:
    "A static content table built from a native `<table>` , with an optional header row, an optional header column, text, badges, links, a value to copy, and an optional pager.",
  group: "Components",
  playground: <DocsTablePlayground />,
  examples: [
    {
      id: "plans",
      title: "Minimal with copy",
      description:
        "The minimal look draws a line under every row. Cells can hold a badge or a value to copy.",
      render: <DocsTablePlansDemo />,
      code: exampleSources["docs-table/plans"],
    },
    {
      id: "grid",
      title: "Grid with row headers",
      description:
        "The grid look with a header column. The empty corner is a plain cell, and numeric cells marked `data-numeric` get tabular figures.",
      render: <DocsTableGridDemo />,
      code: exampleSources["docs-table/grid"],
    },
    {
      id: "pagination",
      title: "Pagination",
      description:
        "You own the page state: render the current rows, update the status text, and set the row indexes.",
      render: <DocsTablePaginationDemo />,
      code: exampleSources["docs-table/pagination"],
    },
  ],
  anatomy: `<DocsTable variant="grid">
  <DocsTableContent aria-label="Rate limits" layout="equal">
    <DocsTableHeader>
      <DocsTableRow>
        <DocsTableHeaderCell>Plan</DocsTableHeaderCell>
        <DocsTableHeaderCell align="end">Requests</DocsTableHeaderCell>
        <DocsTableHeaderCell>Key</DocsTableHeaderCell>
      </DocsTableRow>
    </DocsTableHeader>
    <DocsTableBody>
      <DocsTableRow>
        <DocsTableRowHeader>Free</DocsTableRowHeader>
        <DocsTableCell align="end" data-numeric variant="strong">
          100
        </DocsTableCell>
        <DocsTableCell>
          <DocsTableCopy text="sk_free_123">
            sk_free_123
            <DocsTableCopyIcon>
              <ClipboardIcon />
            </DocsTableCopyIcon>
            <DocsTableCopiedIcon>
              <CheckIcon />
            </DocsTableCopiedIcon>
            <DocsTableCopyLabel>Copy the Free key</DocsTableCopyLabel>
            <DocsTableCopied>Copied</DocsTableCopied>
            <DocsTableCopyFailed>
              Copy failed, the key is selected
            </DocsTableCopyFailed>
          </DocsTableCopy>
        </DocsTableCell>
      </DocsTableRow>
    </DocsTableBody>
  </DocsTableContent>
  <DocsTablePagination>
    <DocsTablePaginationStatus>Showing 1 to 4 of 12 rows</DocsTablePaginationStatus>
    <DocsTablePaginationControls>
      <DocsTablePaginationPrevious
        aria-label="Previous page"
        disabled={page === 0}
        onClick={previous}
      >
        <ChevronLeft />
      </DocsTablePaginationPrevious>
      <DocsTablePaginationPage>1 / 3</DocsTablePaginationPage>
      <DocsTablePaginationNext
        aria-label="Next page"
        disabled={page === last}
        onClick={next}
      >
        <ChevronRight />
      </DocsTablePaginationNext>
    </DocsTablePaginationControls>
  </DocsTablePagination>
</DocsTable>`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "variant",
          type: '"minimal" | "grid"',
          default: '"minimal"',
          description:
            "`minimal` : a line under every row, no frame. `grid` : a frame, lines between cells, sunken header fill.",
        },
      ],
    },
    {
      part: "Content",
      props: [
        {
          name: "layout",
          type: '"equal" | "auto"',
          default: '"equal"',
          description:
            "`equal` : same-width columns with a 120px floor, then sideways scroll; long words break. `auto` : columns size to content; long words don't break.",
        },
        {
          name: "aria-label, aria-labelledby",
          type: "string",
          description:
            "Names the table and its scroll stop. Other props land on the ` ` .",
        },
      ],
    },
    {
      part: "Cell",
      props: [
        {
          name: "variant",
          type: '"subtle" | "strong"',
          default: '"subtle"',
          description:
            "Text color: `text-main-weak` or `text-main-base` .",
        },
      ],
    },
    {
      part: "Copy",
      props: [
        {
          name: "text",
          required: true,
          type: "string",
          description:
            "Written to the clipboard. The other children are the visible value.",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"start"',
          description: "An inline `style.textAlign` still wins.",
        },
        {
          name: "disabled",
          type: "boolean",
          description:
            "Stays focusable with `aria-disabled` , so focus isn't lost at the first or last page.",
          default: "PaginationPrevious",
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
        lookWith: ["variant"],
      },
    ],
  },
  keys: [
    {
      keys: "Tab",
      action:
        "A table that doesn't fit is one stop, named after the table; one that fits adds none",
    },
    {
      keys: "Enter / Space",
      action: "Activates the focused copy or pager button",
    },
    {
      keys: "aria-label",
      action: "On Content, PaginationPrevious, and PaginationNext",
    },
    {
      keys: "aria-rowcount",
      action:
        "On Content when other pages' rows aren't rendered, with `aria-rowindex` on each Row",
    },
  ],
  gotchas: [
    `"CopyLabel" is the whole accessible name of the copy button. Say what is copied ("Copy the Free key") so two buttons don't share a name.`,
    "Page state is yours. Render only the current page's rows and keep the status text one string that changes on every page. Rows on other pages don't print or match find in page; render every row while printing if that matters.",
    "A cell holds any content: paragraphs, lists, inline code, a code block.",
    '`Copy` truncates its value with `layout="equal"`; with `auto`, the column grows to fit.',
    "Only a `Cell` with `data-numeric` gets tabular figures. Put it on cells that hold a number, not text that mentions one.",
    "The copy button is hidden without JavaScript and in print. The pager is hidden in print.",
  ],
  stylingHooks: [
    {
      name: "data-component-item",
      description:
        "`docs-table` (Root), `docs-table-scroller`, `docs-table-content` (the `<table>`), `docs-table-header`, `docs-table-body`, `docs-table-row`, `docs-table-header-cell`, `docs-table-row-header`, `docs-table-cell`, `docs-table-copy`, `docs-table-copy-value`, `docs-table-copy-button`, `docs-table-status` (hidden live region announcing copy results), `docs-table-pagination`, `docs-table-pagination-status`, `docs-table-pagination-controls`, `docs-table-pagination-previous`, `docs-table-pagination-page`, `docs-table-pagination-next`.",
    },
  ],
})
