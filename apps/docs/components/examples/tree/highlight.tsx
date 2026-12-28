"use client";

import { Tree } from "@minthe-ui/ui/tree";

const HighlightExample = () => (
  <Tree.Root aria-label="Guides" className="w-fit max-w-62.5">
    <Tree.Item defaultExpanded>
      <Tree.Row>
        <Tree.FolderIcon />
        <Tree.Label>guides</Tree.Label>
      </Tree.Row>
      <Tree.Group>
        <Tree.Item>
          <Tree.Row>
            <Tree.FileIcon />
            <Tree.Label>quickstart.mdx</Tree.Label>
          </Tree.Row>
        </Tree.Item>
        <Tree.Item highlight>
          <Tree.Row>
            <Tree.FileIcon />
            <Tree.Label>custom-domain.mdx</Tree.Label>
          </Tree.Row>
        </Tree.Item>
        <Tree.Item>
          <Tree.Row>
            <Tree.FileIcon />
            <Tree.Label>redirects.mdx</Tree.Label>
          </Tree.Row>
        </Tree.Item>
      </Tree.Group>
    </Tree.Item>
  </Tree.Root>
);

export default HighlightExample;