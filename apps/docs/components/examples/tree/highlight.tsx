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

export function TreeHighlightDemo() {
  return (
    <Tree aria-label="Guides" className="w-fit max-w-62.5">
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
          <TreeItem highlight>
            <TreeRow>
              <TreeFileIcon />
              <TreeLabel>custom-domain.mdx</TreeLabel>
            </TreeRow>
          </TreeItem>
          <TreeItem>
            <TreeRow>
              <TreeFileIcon />
              <TreeLabel>redirects.mdx</TreeLabel>
            </TreeRow>
          </TreeItem>
        </TreeGroup>
      </TreeItem>
    </Tree>
  )
}
