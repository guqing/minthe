"use client"

import { useState } from "react"
import {
  Tree,
  TreeCheckbox,
  TreeChevron,
  TreeFileIcon,
  TreeFolderIcon,
  TreeGroup,
  TreeItem,
  TreeLabel,
  TreeRow,
} from "@minthe/ui/tree"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

type Flags = {
  chevrons: boolean
  checkboxes: boolean
  highlight: boolean
}

function rowCode(flags: Flags, indent: number, icon: string, label: string) {
  const pad = " ".repeat(indent)
  return [
    `${pad}<TreeRow>`,
    ...(flags.checkboxes ? [`${pad}  <TreeCheckbox />`] : []),
    ...(flags.chevrons ? [`${pad}  <TreeChevron />`] : []),
    `${pad}  <${icon} />`,
    `${pad}  <TreeLabel>${label}</TreeLabel>`,
    `${pad}</TreeRow>`,
  ].join("\n")
}

function buildCode(flags: Flags) {
  const imports = [
    "Tree",
    ...(flags.checkboxes ? ["TreeCheckbox"] : []),
    ...(flags.chevrons ? ["TreeChevron"] : []),
    "TreeFileIcon",
    "TreeFolderIcon",
    "TreeGroup",
    "TreeItem",
    "TreeLabel",
    "TreeRow",
  ]
  const rootProps = flags.checkboxes
    ? ' aria-label="Project files" defaultChecked={[]}'
    : ' aria-label="Project files"'

  return `import { ${imports.join(", ")} } from "@minthe/ui/tree";

<Tree${rootProps}>
  <TreeItem>
${rowCode(flags, 4, "TreeFileIcon", "docs.json")}
  </TreeItem>
  <TreeItem defaultExpanded>
${rowCode(flags, 4, "TreeFolderIcon", "guides")}
    <TreeGroup>
      <TreeItem>
${rowCode(flags, 8, "TreeFileIcon", "quickstart.mdx")}
      </TreeItem>
      <TreeItem${flags.highlight ? " highlight" : ""}>
${rowCode(flags, 8, "TreeFileIcon", "custom-domain.mdx")}
      </TreeItem>
    </TreeGroup>
  </TreeItem>
  <TreeItem>
${rowCode(flags, 4, "TreeFolderIcon", "api-reference")}
    <TreeGroup>
      <TreeItem>
${rowCode(flags, 8, "TreeFileIcon", "openapi.yaml")}
      </TreeItem>
    </TreeGroup>
  </TreeItem>
  <TreeItem>
${rowCode(flags, 4, "TreeFileIcon", "README.md")}
  </TreeItem>
</Tree>`
}

export function TreePlayground() {
  const [chevrons, setChevrons] = useState(false)
  const [checkboxes, setCheckboxes] = useState(false)
  const [highlight, setHighlight] = useState(false)
  const flags = { chevrons, checkboxes, highlight }

  return (
    <PlaygroundPanel
      language="tsx"
      code={buildCode(flags)}
      preview={
        <Tree
          key={`${chevrons}-${checkboxes}-${highlight}`}
          aria-label="Project files"
          className="w-fit max-w-62.5"
          {...(checkboxes ? { defaultChecked: [] } : {})}
        >
          <TreeItem>
            <TreeRow>
              {checkboxes ? <TreeCheckbox /> : null}
              {chevrons ? <TreeChevron /> : null}
              <TreeFileIcon />
              <TreeLabel>docs.json</TreeLabel>
            </TreeRow>
          </TreeItem>
          <TreeItem defaultExpanded>
            <TreeRow>
              {checkboxes ? <TreeCheckbox /> : null}
              {chevrons ? <TreeChevron /> : null}
              <TreeFolderIcon />
              <TreeLabel>guides</TreeLabel>
            </TreeRow>
            <TreeGroup>
              <TreeItem>
                <TreeRow>
                  {checkboxes ? <TreeCheckbox /> : null}
                  {chevrons ? <TreeChevron /> : null}
                  <TreeFileIcon />
                  <TreeLabel>quickstart.mdx</TreeLabel>
                </TreeRow>
              </TreeItem>
              <TreeItem highlight={highlight}>
                <TreeRow>
                  {checkboxes ? <TreeCheckbox /> : null}
                  {chevrons ? <TreeChevron /> : null}
                  <TreeFileIcon />
                  <TreeLabel>custom-domain.mdx</TreeLabel>
                </TreeRow>
              </TreeItem>
            </TreeGroup>
          </TreeItem>
          <TreeItem>
            <TreeRow>
              {checkboxes ? <TreeCheckbox /> : null}
              {chevrons ? <TreeChevron /> : null}
              <TreeFolderIcon />
              <TreeLabel>api-reference</TreeLabel>
            </TreeRow>
            <TreeGroup>
              <TreeItem>
                <TreeRow>
                  {checkboxes ? <TreeCheckbox /> : null}
                  {chevrons ? <TreeChevron /> : null}
                  <TreeFileIcon />
                  <TreeLabel>openapi.yaml</TreeLabel>
                </TreeRow>
              </TreeItem>
            </TreeGroup>
          </TreeItem>
          <TreeItem>
            <TreeRow>
              {checkboxes ? <TreeCheckbox /> : null}
              {chevrons ? <TreeChevron /> : null}
              <TreeFileIcon />
              <TreeLabel>README.md</TreeLabel>
            </TreeRow>
          </TreeItem>
        </Tree>
      }
      controls={[
        {
          type: "switch",
          label: "chevrons",
          checked: chevrons,
          onChange: setChevrons,
        },
        {
          type: "switch",
          label: "checkboxes",
          checked: checkboxes,
          onChange: setCheckboxes,
        },
        {
          type: "switch",
          label: "highlight",
          checked: highlight,
          onChange: setHighlight,
        },
      ]}
    />
  )
}
