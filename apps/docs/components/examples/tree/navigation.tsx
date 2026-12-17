"use client"

import {
  Tree,
  TreeChevron,
  TreeEnd,
  TreeFileIcon,
  TreeFolderIcon,
  TreeGroup,
  TreeItem,
  TreeLabel,
  TreeRow,
} from "@minthe/ui/tree"

const SECTIONS = [
  {
    name: "Getting started",
    pages: ["Introduction", "Quickstart", "Settings"],
  },
  {
    name: "Guides",
    pages: ["Custom domains", "Analytics", "Redirects"],
  },
  { name: "API reference", pages: ["Authentication", "Endpoints", "Errors"] },
]

export function TreeNavigationDemo() {
  return (
    <Tree aria-label="Pages" className="w-fit max-w-62.5">
      {SECTIONS.map((section, index) => (
        <TreeItem defaultExpanded={index === 0} key={section.name}>
          <TreeRow>
            <TreeChevron />
            <TreeFolderIcon />
            <TreeLabel>{section.name}</TreeLabel>
            <TreeEnd>{section.pages.length}</TreeEnd>
          </TreeRow>
          <TreeGroup>
            {section.pages.map((page) => (
              <TreeItem key={page}>
                <TreeRow>
                  <TreeChevron />
                  <TreeFileIcon />
                  <TreeLabel>{page}</TreeLabel>
                </TreeRow>
              </TreeItem>
            ))}
          </TreeGroup>
        </TreeItem>
      ))}
    </Tree>
  )
}
