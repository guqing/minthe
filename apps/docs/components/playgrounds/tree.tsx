"use client"

import {
  Tree,
  TreeFileIcon,
  TreeFolderIcon,
  TreeGroup,
  TreeItem,
  TreeLabel,
  TreeRow,
} from "@minthe/ui/tree"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import { Tree, TreeFileIcon, TreeFolderIcon, TreeGroup, TreeItem, TreeLabel, TreeRow } from "@minthe/ui/tree";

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
  return (
    <PlaygroundPanel
      language="tsx"
      ariaLabel="Tree playground preview"
      code={code}
      preview={
        <Tree aria-label="Project files" className="w-fit max-w-62.5">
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
        </Tree>
      }
    />
  )
}
