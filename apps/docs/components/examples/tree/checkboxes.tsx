"use client";

import { Tree } from "@minthe-ui/ui/tree";
import { useState } from "react";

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
];

const CheckboxesExample = () => {
  const [checked, setChecked] = useState<string[]>(["guides/Analytics"]);

  return (
    <Tree.Root
      aria-label="Pages to export"
      checked={checked}
      className="w-fit max-w-62.5"
      onCheckedChange={setChecked}
    >
      {SECTIONS.map((section) => (
        <Tree.Item defaultExpanded key={section.value} value={section.value}>
          <Tree.Row>
            <Tree.Checkbox />
            <Tree.Chevron />
            <Tree.FolderIcon />
            <Tree.Label>{section.name}</Tree.Label>
          </Tree.Row>
          <Tree.Group>
            {section.pages.map((page) => (
              <Tree.Item key={page} value={`${section.value}/${page}`}>
                <Tree.Row>
                  <Tree.Checkbox />
                  <Tree.Chevron />
                  <Tree.FileIcon />
                  <Tree.Label>{page}</Tree.Label>
                </Tree.Row>
              </Tree.Item>
            ))}
          </Tree.Group>
        </Tree.Item>
      ))}
    </Tree.Root>
  );
};

export default CheckboxesExample;