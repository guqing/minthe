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
} from "@minthe-ui/ui/tree"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Tree, TreeFileIcon, TreeFolderIcon, TreeGroup, TreeItem, TreeLabel, TreeRow } from "@minthe-ui/ui/tree";

<Tree aria-label="Project files">
  <TreeItem>
    <TreeRow>
      <TreeFileIcon />
      <TreeLabel>docs.json</TreeLabel>
    </TreeRow>
  </TreeItem>
  <TreeItem defaultExpanded>
    <TreeRow>
      <TreeFolderIcon />
      <TreeLabel>guides</TreeLabel>
    </TreeRow>
    <TreeGroup>
      <TreeItem>
        <TreeRow>
          <TreeFileIcon />
          <TreeLabel>quickstart.mdx</TreeLabel>
        </TreeRow>
      </TreeItem>
      <TreeItem>
        <TreeRow>
          <TreeFileIcon />
          <TreeLabel>custom-domain.mdx</TreeLabel>
        </TreeRow>
      </TreeItem>
    </TreeGroup>
  </TreeItem>
  <TreeItem>
    <TreeRow>
      <TreeFolderIcon />
      <TreeLabel>api-reference</TreeLabel>
    </TreeRow>
    <TreeGroup>
      <TreeItem>
        <TreeRow>
          <TreeFileIcon />
          <TreeLabel>openapi.yaml</TreeLabel>
        </TreeRow>
      </TreeItem>
    </TreeGroup>
  </TreeItem>
  <TreeItem>
    <TreeRow>
      <TreeFileIcon />
      <TreeLabel>README.md</TreeLabel>
    </TreeRow>
  </TreeItem>
</Tree>`

export function TreePlayground() {
  const [chevrons, setChevrons] = useState(false)
  const [checkboxes, setCheckboxes] = useState(false)
  const [highlight, setHighlight] = useState(false)

  const adornments = (
    <>
      {checkboxes ? <TreeCheckbox /> : null}
      {chevrons ? <TreeChevron /> : null}
    </>
  )

  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Tree playground preview"
      code={code}
      preview={
        <Tree
          aria-label="Project files"
          className="w-fit max-w-62.5"
          defaultChecked={checkboxes ? [] : undefined}
        >
          <TreeItem>
            <TreeRow>
              {adornments}
              <TreeFileIcon />
              <TreeLabel>docs.json</TreeLabel>
            </TreeRow>
          </TreeItem>
          <TreeItem defaultExpanded>
            <TreeRow>
              {adornments}
              <TreeFolderIcon />
              <TreeLabel>guides</TreeLabel>
            </TreeRow>
            <TreeGroup>
              <TreeItem>
                <TreeRow>
                  {adornments}
                  <TreeFileIcon />
                  <TreeLabel>quickstart.mdx</TreeLabel>
                </TreeRow>
              </TreeItem>
              <TreeItem highlight={highlight}>
                <TreeRow>
                  {adornments}
                  <TreeFileIcon />
                  <TreeLabel>custom-domain.mdx</TreeLabel>
                </TreeRow>
              </TreeItem>
            </TreeGroup>
          </TreeItem>
          <TreeItem>
            <TreeRow>
              {adornments}
              <TreeFolderIcon />
              <TreeLabel>api-reference</TreeLabel>
            </TreeRow>
            <TreeGroup>
              <TreeItem>
                <TreeRow>
                  {adornments}
                  <TreeFileIcon />
                  <TreeLabel>openapi.yaml</TreeLabel>
                </TreeRow>
              </TreeItem>
            </TreeGroup>
          </TreeItem>
          <TreeItem>
            <TreeRow>
              {adornments}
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
