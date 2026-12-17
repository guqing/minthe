import { MermaidErrorDemo } from "@/components/examples/mermaid/error"
import { MermaidFullScreenDemo } from "@/components/examples/mermaid/full-screen"
import { MermaidNoTitleDemo } from "@/components/examples/mermaid/no-title"
import { exampleSources } from "@/components/examples/generated-sources"
import { MermaidPlayground } from "@/components/playgrounds/mermaid"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "mermaid",
  title: "Mermaid",
  description:
    "A card that shows a Mermaid diagram rendered to SVG on the server, with zoom buttons and a full-screen view.",
  group: "Components",
  playground: <MermaidPlayground />,
  examples: [
    {
      id: "full-screen",
      title: "Title and full screen",
      description:
        "Mermaid.Expand opens the diagram full screen, with its own zoom and reset.",
      render: <MermaidFullScreenDemo />,
      code: exampleSources["mermaid/full-screen"],
    },
    {
      id: "no-title",
      title: "Without a title",
      description:
        "Leave out Mermaid.Title. The accTitle and accDescr lines still name the diagram for screen readers.",
      render: <MermaidNoTitleDemo />,
      code: exampleSources["mermaid/no-title"],
    },
    {
      id: "error",
      title: "Invalid source",
      description:
        "renderMermaid returns an error instead of throwing. The card shows Mermaid.Error and disables its buttons.",
      render: <MermaidErrorDemo />,
      code: exampleSources["mermaid/error"],
    },
  ],
  anatomy: `<Mermaid.Root className="w-full" source={SOURCE}>
  <Mermaid.Header>
    <Mermaid.Title>Release flow</Mermaid.Title>
    <Mermaid.Actions>
      <Mermaid.ZoomOut>
        <ZoomOutIcon />
        <Mermaid.Label>Zoom out</Mermaid.Label>
      </Mermaid.ZoomOut>
      <Mermaid.ZoomIn>
        <ZoomInIcon />
        <Mermaid.Label>Zoom in</Mermaid.Label>
      </Mermaid.ZoomIn>
      <Mermaid.Expand>
        <ExpandIcon />
        <Mermaid.Label>Open full screen</Mermaid.Label>
      </Mermaid.Expand>
    </Mermaid.Actions>
  </Mermaid.Header>
  <Mermaid.Canvas aria-label="Release flow" />
  <Mermaid.Error>
    This diagram could not be rendered.
    <Mermaid.ErrorMessage />
  </Mermaid.Error>
  <MermaidDialog.Root>
    <MermaidDialog.Header>
      <MermaidDialog.Title>Release flow</MermaidDialog.Title>
      <MermaidDialog.Close>
        <CloseIcon />
        <Mermaid.Label>Close</Mermaid.Label>
      </MermaidDialog.Close>
    </MermaidDialog.Header>
    <MermaidDialog.Canvas aria-label="Release flow">
      <MermaidDialog.Toolbar>
        <MermaidDialog.Zoom>
          <Mermaid.ZoomOut>
            <MinusIcon />
            <Mermaid.Label>Zoom out</Mermaid.Label>
          </Mermaid.ZoomOut>
          <MermaidDialog.ZoomLevel />
          <Mermaid.ZoomIn>
            <PlusIcon />
            <Mermaid.Label>Zoom in</Mermaid.Label>
          </Mermaid.ZoomIn>
        </MermaidDialog.Zoom>
        <MermaidDialog.Reset>
          <MermaidDialog.ResetIcon>
            <UndoIcon />
          </MermaidDialog.ResetIcon>
          Reset
        </MermaidDialog.Reset>
      </MermaidDialog.Toolbar>
    </MermaidDialog.Canvas>
  </MermaidDialog.Root>
</Mermaid.Root>`,
  props: [
    {
      part: "renderMermaid",
      props: [
        {
          name: "source",
          type: "string",
          required: true,
          description:
            "Mermaid text. Returns { svg, width, height, type } or { error } and never throws.",
        },
        {
          name: "id",
          type: "string",
          required: true,
          description:
            "Unique per diagram on the page; prefixes the SVG ids.",
        },
        {
          name: "measurer",
          type: "TextMeasurer",
          description:
            "Text widths for layout. Pass createFontMeasurer with the site font.",
        },
        {
          name: "now",
          type: "Date | number",
          description:
            'Fixes "today" in Gantt charts so cached output stays stable.',
        },
      ],
    },
    {
      part: "createFontMeasurer",
      props: [
        {
          name: "regular",
          type: "ArrayBuffer | Uint8Array",
          required: true,
          description:
            "TTF, OTF, WOFF, or WOFF2 bytes of the font the page shows diagram text in.",
        },
        {
          name: "bold, mono",
          type: "ArrayBuffer | Uint8Array",
          description:
            "Without bold, bold text uses regular widths.",
        },
      ],
    },
    {
      part: "Root",
      props: [
        {
          name: "svg",
          type: "string",
          description: "From renderMermaid. Ignored while error is set.",
        },
        {
          name: "error",
          type: "{ message }",
          description:
            "Shows Error instead of Canvas and disables the buttons.",
        },
        {
          name: "open, defaultOpen",
          type: "boolean",
          default: "false",
          description: "Full-screen dialog state.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Runs when the full-screen dialog opens or closes.",
        },
      ],
    },
    {
      part: "Shared by several parts",
      props: [
        {
          name: "aria-label",
          type: "string",
          description: "Name of the focusable diagram region.",
        },
        {
          name: "onClick",
          type: "MouseEventHandler<HTMLButtonElement>",
          description:
            "Present on ZoomIn. Calling preventDefault() skips the zoom.",
        },
      ],
    },
  ],
  keys: [
    {
      keys: "↑ ↓ ← →",
      action: "Pans the focused canvas; hold ⇧ for bigger steps",
    },
    { keys: "+ -", action: "Zooms in or out" },
    { keys: "0", action: "Fits the diagram again" },
    { keys: "Esc", action: "Closes the full-screen dialog" },
  ],
  stylingHooks: [
    { name: "mermaid", description: "The card." },
    { name: "mermaid-header", description: "Title and actions row." },
    { name: "mermaid-title", description: "Diagram title." },
    { name: "mermaid-actions", description: "Zoom and expand buttons." },
    { name: "mermaid-zoom-out", description: "Zoom out button." },
    { name: "mermaid-zoom-in", description: "Zoom in button." },
    { name: "mermaid-expand", description: "Full-screen button." },
    { name: "mermaid-canvas", description: "Focusable, pannable diagram region." },
    { name: "mermaid-stage", description: "Transformed SVG wrapper." },
    { name: "mermaid-error", description: "Error box." },
    { name: "mermaid-error-message", description: "Raw error message." },
    { name: "mermaid-dialog", description: "Full-screen popup." },
    { name: "mermaid-dialog-header", description: "Dialog title and close row." },
    { name: "mermaid-dialog-title", description: "Dialog title." },
    { name: "mermaid-close", description: "Dialog close button." },
    { name: "mermaid-dialog-canvas", description: "Pannable dialog canvas." },
    { name: "mermaid-toolbar", description: "Floating zoom toolbar." },
    { name: "mermaid-zoom", description: "Zoom button group." },
    { name: "mermaid-zoom-level", description: "Current zoom percentage." },
    { name: "mermaid-reset", description: "Reset button." },
  ],
  lintContract: {
    intro:
      "Each part checks its className against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["*"],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "Screen readers get the node text, not the connections. Have authors add accTitle and accDescr to the Mermaid source; they become the SVG's title and description. They should say what the diagram shows (the path through a flowchart), not how it looks.",
  ],
  gotchas: [
    "Render on the server and cache the result; the browser never loads the diagram renderer (the card is about 5 KB gzipped on top of Button). Import mermaid/dialog only where full screen is offered; its popup (about 21 KB gzipped) downloads when Expand is hovered, focused, or clicked.",
    "Always render MermaidDialog.Title, visually hidden if needed; it names the dialog.",
    "Pass svg only from renderMermaid, because Mentha inserts it as HTML.",
    "Measure with the font the page shows. With another font, labels overflow or float in wide boxes.",
    "id must be unique on the page; the dialog copy renames the SVG ids itself.",
    "ZoomIn, ZoomOut, ZoomLevel and Reset act on the dialog inside MermaidDialog.Root, and on the card everywhere else.",
    "In the card, a plain wheel scrolls the page and ⌘ with the wheel or a pinch zooms; in the dialog the wheel pans. On touch, the card lets vertical swipes scroll the page, so pinching is reliable only full screen.",
    "Wide diagrams shrink to fit the card, never below half size; users drag to see the rest.",
    "Mermaid themes and themeVariables are ignored. Colors come from Mentha tokens and follow dark mode without a re-render.",
    "A %%{init}%% block with flowchart settings replaces Mentha's default step-shaped edges.",
  ],
  patterns: [
    {
      title: "Card without a title",
      code: `<Mermaid className="w-full" source={SOURCE}>
  <MermaidHeader>
    <MermaidActions>
      {/* ZoomOut, ZoomIn, Expand */}
    </MermaidActions>
  </MermaidHeader>
  <MermaidCanvas aria-label="Diagram" />
</Mermaid>`,
    },
  ],
})
