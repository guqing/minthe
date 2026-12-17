import { TablePlayground } from "@/components/playgrounds/table"
import { TableSortableDemo } from "@/components/examples/table/sortable"
import { TableSelectionAndActionsDemo } from "@/components/examples/table/selection-and-actions"
import { TableSelectCellDemo } from "@/components/examples/table/select-cell"
import { TablePagesDemo } from "@/components/examples/table/pages"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "table",
  title: "Table",
  description:
    "A data table built on Base UI Mosaic. Pass typed `columns` and `rows` ; Table renders the card, header, cell kinds, sort icons, checkbox column, pager, skeletons, and empty state.",
  group: "Components",
  playground: <TablePlayground />,
  examples: [
    {
      id: "sortable",
      title: "Cell kinds and sorting",
      description:
        "Each column sets a `kind` (here, avatar and badge, with a badge color per value) or a `type` (here, number). `sortMode` makes every header sortable.",
      render: <TableSortableDemo />,
      code: exampleSources["table/sortable"],
    },
    {
      id: "selection-and-actions",
      title: "Selection and row actions",
      description:
        "`rowSelectionMode` adds a checkbox column. The key is a copy cell, and the actions column holds a row menu.",
      render: <TableSelectionAndActionsDemo />,
      code: exampleSources["table/selection-and-actions"],
    },
    {
      id: "select-cell",
      title: "Select cell",
      description:
        "A select cell edits one field in place. The pick comes back through `onRowChange` ; write it into your rows.",
      render: <TableSelectCellDemo />,
      code: exampleSources["table/select-cell"],
    },
    {
      id: "pages",
      title: "Pages",
      description:
        "`pageSize={10}` splits 24 rows into pages, with a pager under the card. The index column keeps counting across pages.",
      render: <TablePagesDemo />,
      code: exampleSources["table/pages"],
    },
  ],
  anatomy: `"use client";

type Member = {
  id: number;
  email: string;
  role: "admin" | "member" | null;
  joined: Date;
  lastSeen: string;
  seats: number;
};

const COLUMNS: TableColumn<Member>[] = [
  { id: "email", label: "Member", minSize: 200 },
  {
    id: "role",
    kind: "select",
    options: ROLE_OPTIONS,
    placeholder: "No role",
    defaultSize: 140,
  },
  { id: "joined", type: "date", defaultSize: 140 },
  { id: "lastSeen", type: "dateTime", format: "relative", defaultSize: 160 },
  { id: "seats", type: "number", defaultSize: 120 },
  {
    id: "actions",
    kind: "actions",
    cell: (row) => <MenuItem onClick={() => remove(row.id)}>Remove</MenuItem>,
  },
];

<Table
  aria-label="Members"
  columns={COLUMNS}
  rows={rows}
  onRowChange={updateRow}
  sortMode="single"
/>;`,
  props: [
    {
      part: "Root",
      props: [
        {
          name: "columns",
          required: true,
          type: "TableColumn<Row>[]",
          description: "Hoist it: a new array re-measures the grid.",
        },
        {
          name: "rows",
          required: true,
          type: "Row[]",
          description:
            "Selection, sort, and page are kept by row `id` , so a refetch with the same ids keeps them; vanished ids leave the selection. Hoist `getSubRows` (a new function re-flattens the rows); `onRowClick` , `onRowChange` , and `onExpandedRowsChange` can be inline.",
        },
        {
          name: "aria-label, aria-labelledby",
          type: "string",
          description:
            "Required when there are no `children` : set one of the two.",
        },
        {
          name: "empty",
          type: "ReactNode",
          description:
            "Replaces the body when there are no rows; hidden while `loading` . Give it copy or omit it.",
        },
        {
          name: "sortMode",
          type: '"none" | "single" | "multiple"',
          default: '"none"',
          description:
            'Every column is sortable unless `sortable: false` . `defaultSort` , `sort` , and `onSortChange` pass through. With `sortMode="multiple"` , Shift-click adds a column.',
        },
        {
          name: "rowSelectionMode",
          type: '"none" | "single" | "multiple"',
          default: '"none"',
          description:
            "Adds a 27px checkbox column; `selectionColumn={false}` drops it. `defaultSelectedRows` , `selectedRows` , `onSelectedRowsChange` (`TableRowId[]` ), and `isRowSelectable` pass through.",
        },
        {
          name: "rowSelectionOnClick",
          type: '"none" | "toggle" | "replace"',
          default: '"none"',
          description:
            'Mosaic defaults to `"replace"` . With `"none"` , only the checkbox or Space changes the selection.',
        },
        {
          name: "pageSize",
          type: "number",
          description:
            "Adds `Table.Pagination` under the card. Pass `pageSize={10}` whenever the data can exceed 10 rows, also while filtering; omit it otherwise. Never larger: every open select or menu re-renders the visible rows. `defaultPage` , `page` and `onPageChange` count from zero (`paginationItems` from `Pagination` counts from one).",
        },
        {
          name: "dataMode",
          type: '"client" | "server"',
          default: '"client"',
          description: 'With `"server"` , `rows` is the current page.',
        },
        {
          name: "rowCount",
          type: "number",
          description: "The total row count in server mode; `-1` means unknown.",
        },
        {
          name: "loading",
          type: "boolean",
          default: "false",
          description:
            'Existing rows render as skeletons, so selection, focus, and page survive a refetch. An empty table gets `loadingRows` placeholders. The grid is `aria-busy` , screen readers hear "Loading", and the pager hides while the total is unknown.',
        },
        {
          name: "loadingRows",
          type: "number",
          description: "Defaults to `pageSize` , or 4 without paging.",
        },
        {
          name: "getSubRows",
          type: "(row) => Row[] | undefined",
          description:
            "Expandable rows: a click or Enter toggles; children indent and drop the avatar. `defaultExpandedRows` , or `expandedRows` and `onExpandedRowsChange` (`TableRowId[]` ). Throws with `sortMode` or `pageSize` .",
        },
        {
          name: "onRowChange",
          type: "(row, previous) => void",
          description:
            "Called by select cells. Write the row back: `rows.map((r) => (r.id === row.id ? row : r))` .",
        },
        {
          name: "onRowClick",
          type: "(row) => void",
          description:
            "For in-page actions (open a Drawer, select a record). Fires on a click outside a control or Enter in a cell; with `getSubRows` , only leaf rows. A row that opens a URL is a `rowLink` column instead; the two together throw.",
        },
        {
          name: "hiddenColumns",
          type: "string[]",
          description: "Column ids to hide.",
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
        accepts: [
          "m-*",
          "order-*",
          "self-*",
          "col-*",
          "max-w-*",
          "min-h-0",
        ],
        lookWith: [
          "sortMode",
          "rowSelectionMode",
          "rowSelectionOnClick",
          "dataMode",
        ],
      },
    ],
  },
  keys: [
    {
      keys: "↑ / ↓ / ← / →",
      action:
        "Moves between cells; ↑ from the first row moves to the header",
    },
    {
      keys: "Home / End",
      action: "Jumps to the first or last cell in the row",
    },
    {
      keys: "⌘Home / ⌘End",
      action: "Jumps to the first or last row",
    },
    {
      keys: "Page Up / Page Down",
      action: "Moves focus up or down by one screen of rows",
    },
    {
      keys: "Enter",
      action: "Runs `onRowClick`, or opens or closes an expandable row",
    },
    { keys: "Space", action: "Selects or deselects a selectable row" },
    {
      keys: "⇧Space",
      action:
        'Selects every row from the last selected one, with `rowSelectionMode="multiple"`',
    },
    {
      keys: "⌘A",
      action:
        'Selects every row, with `rowSelectionMode="multiple"`',
    },
    { keys: "Esc", action: "Clears the selection" },
  ],
  accessibility: [
    "Tab enters the grid once. Enter enters a cell's control (copy button, select, menu); arrow keys land on a link cell's link directly, so one Enter follows it. Don't add `tabIndex` or `onKeyDown` to cells.",
    "Live regions are built in (page status, \"Copied\", \"Loading\"), and empty values render a dash announced as \"Empty\".",
  ],
  stylingHooks: [
    {
      name: "data-component-item",
      description:
        "`table` (Root), `table-viewport`, `table-grid`, `table-header`, `table-header-row`, `table-body`, `table-row`, `table-header-cell`, `table-header-label`, `table-cell`, `table-avatar-cell`, `table-badge-cell`, `table-checkbox-cell`, `table-checkbox-header-cell`, `table-action-cell`, `table-copy-cell`, `table-link-cell`, `table-select-cell`, `table-empty`, `table-empty-value`, `table-secondary-value`, `table-pagination`. Each specialized cell replaces `table-cell`, so match every cell with `[role=\"gridcell\"]` or `[data-column-id]`. Columns of kind `index` and `chevron` render `table-index-cell` and `table-chevron-cell`. `Table.Value`, `Table.AutoCell` and `Table.AutoHeaderCell` render no element of their own. `Table.Avatar` and `Table.Badge` keep `avatar` and `badge`, and loading bars keep `skeleton`.",
    },
    {
      name: "Inner elements",
      description:
        "`table-header-cell-icon` (sort arrows), `table-checkbox-cell-box` and `table-checkbox-cell-indicator` (the header checkbox uses `table-checkbox-header-cell-box` and `-indicator`), `table-chevron-cell-icon`, `table-action-cell-trigger`, `table-copy-cell-button`, `table-select-cell-trigger` (its text keeps `select-value`), `table-row-link` (the `rowLink` overlay), `table-scrollbar` (both axes, with `data-orientation`), and in pagination `table-pagination-status`, `table-pagination-controls`, `table-pagination-previous`, `table-pagination-page`, and `table-pagination-next`. A plain `LinkCell` link keeps `link`. The action menu and the select list are portaled out of the table, so they carry `table-action-cell-positioner`, `table-action-cell-popup`, `table-select-cell-positioner`, and `table-select-cell-popup`. The rows inside keep `menu-*` and `select-*`. Text spans inside cells have no value; style the cell.",
    },
    {
      name: "State attributes",
      description:
        "Present only when true. On `table-row`: `data-selected`, `data-selectable`, `data-even`, `data-odd`, `data-submitting`, `data-row-index`, plus `data-depth` (from 0) and `data-open` (expanded) in tree mode only. On cells: `data-column-id`, `data-type`, `data-pinned`, `data-pinned-boundary`, `data-editing`, `data-invalid`. On header cells: `data-sort-direction` (`asc` or `desc`). On the checkbox box and indicator: `data-checked`, `data-indeterminate`, `data-disabled`, plus `data-unchecked` on the box. The triggers show `data-popup-open` while their popup is open, and pagination buttons get `data-disabled` on the first and last page. Loading has no attribute of its own: `table-grid` gets `aria-busy=\"true\"`. The card background is `[data-component-item=\"table\"]::before`, and row dividers are `::after` on `table-row`.",
    },
  ],
  gotchas: [
    "Set alignment with the column's `align`. `Table.SecondaryValue` inherits `align: \"end\"`, so don't add `text-end`, and keep it inline (`block` swaps the ellipsis for hard clipping). A `custom` cell with `align: \"end\"` already sits at the end; don't add `ms-auto` or `justify-end`.",
    "Edit a row's fields in a `Dialog` opened from a `kind: \"actions\"` item. The `select` kind is the only in-cell edit.",
    "Date columns parse once. `cell` and `isEmpty` get a `Date`; `sortComparator`, `filterOperators` and `getApplyGlobalFilterFn` get `Date | undefined` (unparsable values render empty); `sortValueGetter(row)` must return a `Date`. A `type: \"date\"` column stays in UTC unless the `Intl` options set `timeZone`.",
    "`href` stays required on a link column reused for placeholder tables; pass `href: () => null` when there is no destination yet. Type errors name the problem: a field that cannot hold a kind is rejected on `kind` with the kinds it can hold; foreign fields on a text column report `needs: 'kind: \"link\"'`; an unknown `id` without a kind reports a missing `kind`.",
    "Only object literals get excess-property checks. Inside `useMemo`, a helper, or a spread, write `satisfies TableColumn<Row>[]`, or a foreign field slips through. Build columns where `Row` is concrete: a wrapper generic over `Row` can forward `TableColumn<Row>[]` but cannot construct kind columns.",
    "`dateTime` and `time` cells paint in UTC on the server and switch to the viewer's zone after hydration; `relative` cells are empty in the server HTML. Neither causes a hydration mismatch.",
    "Row height, header height, and virtualization are fixed: no `rowHeight`, `size`, or density prop. Long values truncate; rows never grow.",
    "A `pinned` column with a non-px `defaultSize` throws (actions columns default to 60px). Mosaic's `pinnedColumns` props are not on `Table`; to pin at runtime, change `pinned` in `columns`.",
    "With `getSubRows` the grid is `role=\"treegrid\"`; query that role in tests.",
    "A row that opens a URL is a `rowLink: true` link column, never `onRowClick` with `router.push`. The cell renders a real `<a>` whose `::before` covers the row, so a click anywhere follows it and ⌘-click, middle-click, the context menu and the status bar URL all work. Screen readers hear one link per row, named by that cell, so pick the cell that names the destination.",
    "In Next.js, pass `render: (row) => <NextLink href={…} />` so navigation stays client-side; `NextLink` requires `href` in its types, so give it the same value as the column `href`.",
    "A link column's `cell` output sits in a `block truncate` `<a>`. An icon before the name needs a flex wrapper: `<span className=\"flex items-center gap-2\">{icon}<span className=\"min-w-0 truncate\">{name}</span></span>`. Its `id` must be a row field holding `string | null | undefined`; a display id such as `nameView` does not type check, so format the real field in `cell`.",
    "Checkbox, copy, select, actions and link cells sit above the row link and keep their clicks; `custom` cell content sits under it, so a click there follows the link. Put row actions in an `actions` column. One control that must stay in a custom cell (`Switch.Root`, `Tooltip.Link`, `Popover.Trigger`, `Button`, `Link`) takes `className=\"relative z-2\"`, above the `z-1` row link.",
    "One `rowLink` column per table, not `pinned`, `external`, or in `hiddenColumns`. `Table` throws when it meets `onRowClick`, `getSubRows`, or a `rowSelectionOnClick` other than `\"none\"`, since the link takes every click. The checkbox column works with it.",
    "`kind: \"index\"` numbers positions, not records. A number that belongs to the record (an invoice number) is a field column with `type: \"number\"`.",
    "A trailing arrow on clickable rows is `{ id: \"open\", kind: \"chevron\" }` as the last column, never a `custom` column with a chevron icon. `Table` throws when the table has neither `onRowClick` nor a `rowLink` column.",
    "Use `empty` on `Root` for zero rows only, not for loading or errors.",
    "The pager reads \"Showing N out of M items\". In `dataMode=\"server\"` with `rowCount={-1}` it reads \"Showing N items\" and only Next and Previous work.",
    "An overlay opened from an actions `MenuItem` (a delete `AlertDialog`, an edit `Dialog`) returns focus to that row's actions button when it closes. Don't capture the trigger with `onFocusCapture`, `.closest()`, or `finalFocus`.",
  ],
  patterns: [
    {
      title: "An end-aligned secondary value needs no alignment or display classes",
      code: `type RankedRow = { id: string; rank: number };

const RANK_COLUMN: TableColumn<RankedRow> = {
  id: "rank",
  label: "#",
  type: "number",
  align: "end",
  defaultSize: 36,
  cell: (value) => <Table.SecondaryValue>{value}</Table.SecondaryValue>,
};`,
    },
    {
      title: "Server pages with a known total",
      code: `const [page, setPage] = useState(0);
const { data, isPending } = useMembers(page);

<Table
  aria-label="Members"
  columns={COLUMNS}
  dataMode="server"
  loading={isPending}
  onPageChange={setPage}
  page={page}
  pageSize={10}
  rowCount={data?.total ?? -1}
  rows={data?.items ?? []}
/>;`,
    },
    {
      title: "An actions item that needs confirmation",
      code: `const [target, setTarget] = useState<Member | null>(null);
{ id: "actions", kind: "actions", cell: (row) => <MenuItem onClick={() => setTarget(row)}>Remove</MenuItem> }
<AlertDialog.Root onOpenChange={(open) => { if (!open) setTarget(null); }} open={target !== null}>…</AlertDialog.Root>`,
    },
    {
      title: "Migrating a row that navigates with onRowClick and router.push",
      description:
        "Delete `onRowClick`, the `stopPropagation` fences, and the `useRouter` import. Tracking moves to the `onClick` on `render`'s element. Replace a chevron `custom` column with `{ id: \"open\", kind: \"chevron\" }`; it already hides on rows whose `href` is `null`.",
      code: `type EventRow = {
  id: string;
  subtype: string;
  credits: number;
  href: string | null;
};
const COLUMNS: TableColumn<EventRow>[] = [
  {
    id: "subtype",
    kind: "link",
    rowLink: true,
    href: (row) => row.href,
    render: (row) => (
      <NextLink href={row.href ?? ""} onClick={() => track(row)} />
    ),
    cell: (subtype) => LABELS[subtype] ?? subtype,
  },
  { id: "credits", type: "number", defaultSize: 120 },
];

<Table aria-label="Activity" columns={COLUMNS} rows={rows} />`,
    },
  ],
})
