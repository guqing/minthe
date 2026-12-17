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

const SECTIONS = [
  {
    name: "Guides",
    pages: ["Custom domains", "Analytics", "Redirects"],
    value: "guides",
  },
  {
    name: "API reference",
    pages: ["Authentication", "Endpoints", "Errors"],
    value: "api",
  },
]

export function TreeCheckboxesDemo() {
  const [checked, setChecked] = useState<string[]>(["guides/Analytics"])

  return (
    <Tree
      aria-label="Pages to export"
      checked={checked}
      className="w-fit max-w-62.5"
      onCheckedChange={setChecked}
    >
      {SECTIONS.map((section) => (
        <TreeItem defaultExpanded key={section.value} value={section.value}>
          <TreeRow>
            <TreeCheckbox />
            <TreeChevron />
            <TreeFolderIcon />
            <TreeLabel>{section.name}</TreeLabel>
          </TreeRow>
          <TreeGroup>
            {section.pages.map((page) => (
              <TreeItem key={page} value={`${section.value}/${page}`}>
                <TreeRow>
                  <TreeCheckbox />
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
