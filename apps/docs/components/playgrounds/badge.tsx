"use client";

import { useState } from "react";
import { Badge, type BadgeVariants } from "@minthe/ui/badge";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

type BadgeVariant = NonNullable<BadgeVariants["variant"]>;
type BadgeSize = NonNullable<BadgeVariants["size"]>;

const variantOptions = [
  { label: "default", value: "default" },
  { label: "secondary", value: "secondary" },
  { label: "outline", value: "outline" },
  { label: "ghost", value: "ghost" },
  { label: "destructive", value: "destructive" },
  { label: "success", value: "success" },
  { label: "warning", value: "warning" },
  { label: "info", value: "info" },
];

export function BadgePlayground() {
  const [variant, setVariant] = useState<BadgeVariant>("default");
  const [size, setSize] = useState<BadgeSize>("base");

  const code = `<Badge variant="${variant}" size="${size}">\n  Published\n</Badge>`;

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <Badge variant={variant} size={size}>
          Published
        </Badge>
      }
      controls={[
        {
          type: "select",
          label: "variant",
          value: variant,
          options: variantOptions,
          onChange: (value) => setVariant(value as BadgeVariant),
        },
        {
          type: "segmented",
          label: "size",
          value: size,
          options: [
            { label: "base", value: "base" },
            { label: "small", value: "small" },
          ],
          onChange: (value) => setSize(value as BadgeSize),
        },
      ]}
    />
  );
}
