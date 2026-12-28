"use client";

import { useState } from "react";
import {
  ColorPalette,
  ColorPaletteItem,
  ColorPaletteItems,
  ColorPaletteName,
  ColorPaletteRow,
  ColorPaletteTitle,
  ColorPaletteValue,
  type ColorPaletteVariant,
} from "@minthe-ui/ui/color-palette";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

const COLORS = [
  { name: "primary", value: "#0D9373" },
  { name: "primary-dark", value: "#0A6E56" },
  { name: "ink", value: "#171717" },
  { name: "slate", value: "#334155" },
];

export function ColorPalettePlayground() {
  const [variant, setVariant] = useState<ColorPaletteVariant>("compact");
  const indentation = variant === "table" ? "      " : "    ";

  const code = [
    'import { ColorPalette } from "@minthe-ui/ui/color-palette";',
    "",
    `<ColorPalette.Root${variant === "table" ? ' variant="table"' : ""}>`,
    ...(variant === "table" ? ["  <ColorPalette.Row>"] : []),
    ...(variant === "table"
      ? ["    <ColorPalette.Title>Brand</ColorPalette.Title>"]
      : []),
    `${variant === "table" ? "    " : "  "}<ColorPalette.Items>`,
    ...COLORS.flatMap((color) => [
      `${indentation}<ColorPalette.Item color="${color.value}">`,
      `${indentation}  <ColorPalette.Name>${color.name}</ColorPalette.Name>`,
      `${indentation}  <ColorPalette.Value>${color.value}</ColorPalette.Value>`,
      `${indentation}</ColorPalette.Item>`,
    ]),
    `${variant === "table" ? "    " : "  "}</ColorPalette.Items>`,
    ...(variant === "table" ? ["  </ColorPalette.Row>"] : []),
    "</ColorPalette.Root>",
  ].join("\n");

  const items = (
    <ColorPaletteItems>
      {COLORS.map((color) => (
        <ColorPaletteItem color={color.value} key={color.name}>
          <ColorPaletteName>{color.name}</ColorPaletteName>
          <ColorPaletteValue>{color.value}</ColorPaletteValue>
        </ColorPaletteItem>
      ))}
    </ColorPaletteItems>
  );

  return (
    <PlaygroundPanel
      ariaLabel="Color palette playground preview"
      code={code}
      preview={
        <ColorPalette className="w-full" variant={variant}>
          {variant === "table" ? (
            <ColorPaletteRow>
              <ColorPaletteTitle>Brand</ColorPaletteTitle>
              {items}
            </ColorPaletteRow>
          ) : (
            items
          )}
        </ColorPalette>
      }
      controls={[
        {
          type: "segmented",
          label: "variant",
          value: variant,
          options: [
            { label: "compact", value: "compact" },
            { label: "table", value: "table" },
          ],
          onChange: (value) => setVariant(value as ColorPaletteVariant),
        },
      ]}
    />
  );
}
