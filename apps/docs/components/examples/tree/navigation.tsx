"use client";

import { Tree } from "@minthe-ui/ui/tree";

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
];

const NavigationExample = () => (
  <Tree.Root aria-label="Pages" className="w-fit max-w-62.5">
    {SECTIONS.map((section, index) => (
      <Tree.Item defaultExpanded={index === 0} key={section.name}>
        <Tree.Row>
          <Tree.Chevron />
          <Tree.FolderIcon />
          <Tree.Label>{section.name}</Tree.Label>
          <Tree.End>{section.pages.length}</Tree.End>
        </Tree.Row>
        <Tree.Group>
          {section.pages.map((page) => (
            <Tree.Item key={page}>
              <Tree.Row>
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

export default NavigationExample;