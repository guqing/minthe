import { PromptCopyOnlyDemo } from "@/components/examples/prompt/copy-only"
import { PromptOpenInDemo } from "@/components/examples/prompt/open-in"
import { PromptBodyDemo } from "@/components/examples/prompt/body"
import { PromptPlayground } from "@/components/playgrounds/prompt"
import { exampleSources } from "@/components/examples/generated-sources"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "prompt",
  title: "Prompt",
  description: "A card that holds an AI prompt: a title, a Copy button, an optional Open in menu for Claude, ChatGPT, and Cursor, and the prompt text clamped to four lines with a Show all button.",
  group: "Components",
  playground: <PromptPlayground />,
  examples: [
    {
      id: "copy-only",
      title: "Copy only",
      description: "A title and one Copy button. After a copy, the label reads Copied for two seconds.",
      render: <PromptCopyOnlyDemo />,
      code: exampleSources["prompt/copy-only"],
    },
    {
      id: "open-in",
      title: "Open in Claude, ChatGPT, or Cursor",
      description: "Copy plus a menu of Open in links. Each item opens the tool with the prompt filled in.",
      render: <PromptOpenInDemo />,
      code: exampleSources["prompt/open-in"],
    },
    {
      id: "body",
      title: "With the prompt text",
      description: "Add `Prompt.Body` to show the prompt text, clamped to four lines, and `Prompt.Expand` for the Show all row.",
      render: <PromptBodyDemo />,
      code: exampleSources["prompt/body"],
    },
  ],
  anatomy: "<Prompt value={promptText}>\n  <PromptHeader>\n    <PromptTitle>Publish my docs</PromptTitle>\n    <PromptActions>\n      <PromptCopy>\n        <PromptCopyIcon><ClipboardIcon /></PromptCopyIcon>\n        <PromptCopiedIcon><CheckIcon /></PromptCopiedIcon>\n        <PromptCopyLabel>Copy prompt</PromptCopyLabel>\n        <PromptCopied>Copied</PromptCopied>\n      </PromptCopy>\n      <PromptMenu>\n        <PromptMenuTrigger>\n          <ChevronIcon />\n          <PromptMenuLabel>More options</PromptMenuLabel>\n        </PromptMenuTrigger>\n        <PromptOpenIn provider=\"claude\">Open in Claude</PromptOpenIn>\n        <PromptOpenIn provider=\"chatgpt\">Open in ChatGPT</PromptOpenIn>\n        <PromptOpenIn provider=\"cursor\">Open in Cursor</PromptOpenIn>\n      </PromptMenu>\n    </PromptActions>\n  </PromptHeader>\n  <PromptBody />\n  <PromptExpand>\n    <PromptExpandLabel>\n      Show all <PromptExpandDetail><PromptLineCount /> lines</PromptExpandDetail>\n    </PromptExpandLabel>\n    <PromptCollapseLabel>Show less</PromptCollapseLabel>\n  </PromptExpand>\n</Prompt>",
  props: [
    {
      part: "Root",
      props: [
        {
          name: "value",
          type: "string",
          required: true,
          description: "The raw prompt, not rendered Markdown. Copy and Open in send it as shown, except that CRLF becomes LF and blank edge lines and invisible bidi and tag characters are removed.",
        },
        {
          name: "collapsedLines",
          type: "number",
          default: "4",
          required: false,
          description: "Lines shown while collapsed. The body collapses only when the text is longer than `collapsedLines + 1` lines.",
        },
        {
          name: "expanded, defaultExpanded, onExpandedChange",
          type: "boolean",
          required: false,
          description: "Controlled and uncontrolled Show all state. `onExpandedChange` is `(expanded: boolean) => void`.",
        },
        {
          name: "onCopy",
          type: "({ text, source }) => void",
          required: false,
          description: "Runs after a successful copy. `source` is `\"copy\"`, or the provider whose link copied an over-long prompt.",
        },
        {
          name: "onOpen",
          type: "({ provider, href, prefilled }) => void",
          required: false,
          description: "Runs when a user chooses an Open in item.",
        },
      ],
    },
    {
      part: "OpenIn",
      props: [
        {
          name: "provider",
          type: "\"claude\" | \"chatgpt\" | \"cursor\"",
          required: true,
          description: "Picks the URL; the icon is your child.",
        },
      ],
    },
  ],
  keys: [
    { keys: "Tab", action: "Moves between Copy, the Open in menu, and Show all." },
    { keys: "Enter / Space", action: "Copies the prompt or opens the menu." },
    { keys: "Esc", action: "Closes the menu." },
  ],
  stylingHooks: [
    { name: "data-component-item=\"prompt\"", description: "Root card; `data-open`, `data-clamped`, `data-overflowing`." },
    { name: "data-component-item=\"prompt-header\" / -title / -actions", description: "The header line." },
    { name: "data-component-item=\"prompt-copy\" / -copy-label / -copied", description: "The Copy button and its labels." },
    { name: "data-component-item=\"prompt-menu-trigger\" / -popup / -open-in", description: "The Open in menu." },
    { name: "data-component-item=\"prompt-body\" / -text", description: "The clamped prompt text." },
    { name: "data-component-item=\"prompt-expand-row\" / -expand / -expand-label", description: "The Show all row." },
  ],
  lintContract: {
    intro: "Each part checks its `className` against this table. Anything else fails, and the message names what to change.",
    rows: [
      {
        part: "Root",
        accepts: ["*"],
        lookWith: [],
      },
    ],
  },
  accessibility: [
    "Every label is a required child; missing text leaves an unnamed button.",
    "`Copied` replaces the Copy label for two seconds and is announced through a live region.",
    "Open in items are real links that only prefill.",
    "Show all expands a collapsed prompt and Show less keeps the button in place.",
  ],
  gotchas: [
    "Every label is a required child.",
    "Open in items only prefill; ChatGPT uses `?prompt=`, never `?q=`.",
    "Cursor refuses deeplinks that mention `.env`, match its safety filter, or contain invisible format characters.",
    "`onCopy`, `onOpen`, and `onExpandedChange` are functions, so pass them from a client file.",
  ],
  patterns: [
    {
      title: "Copy only",
      description: "Put a single Copy in Actions when the prompt does not need an Open in menu.",
      code: "<Prompt value={text}>\n  <PromptHeader>\n    <PromptTitle>{title}</PromptTitle>\n    <PromptActions>\n      <PromptCopy>\n        <PromptCopyIcon><ClipboardIcon /></PromptCopyIcon>\n        <PromptCopyLabel>Copy prompt</PromptCopyLabel>\n        <PromptCopied>Copied</PromptCopied>\n      </PromptCopy>\n    </PromptActions>\n  </PromptHeader>\n</Prompt>",
    },
  ],
})
