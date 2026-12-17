"use client";

import { useState } from "react";
import {
  ColorPalette,
  ColorPaletteItem,
  ColorPaletteItems,
  ColorPaletteName,
  ColorPaletteValue,
  type ColorPaletteVariant,
} from "@minthe/ui/color-palette";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

const COLORS = [
  { name: "primary", value: "#0D9373" },
  { name: "primary-dark", value: "#0A6E56" },
  { name: "ink", value: "#171717" },
  { name: "slate", value: "#334155" },
];

export function ColorPalettePlayground() {
  const [variant, setVariant] = useState<ColorPaletteVariant>("compact");

  const code = [
    'import { ColorPalette, ColorPaletteItem, ColorPaletteItems, ColorPaletteName, ColorPaletteValue } from "@minthe/ui/color-palette"',
    "",
    `<ColorPalette${variant === "compact" ? "" : ` variant="${variant}"`}>`,
    "  <ColorPaletteItems>",
    ...COLORS.flatMap((color) => [
      `    <ColorPaletteItem color="${color.value}">`,
      `      <ColorPaletteName>${color.name}</ColorPaletteName>`,
      `      <ColorPaletteValue>${color.value}</ColorPaletteValue>`,
      "    </ColorPaletteItem>",
    ]),
    "  </ColorPaletteItems>",
    "</ColorPalette>",
  ].join("\n");

  return (
    <PlaygroundPanel
      ariaLabel="Color palette playground preview"
      code={code}
      preview={
        <ColorPalette className="w-full" variant={variant}>
          <ColorPaletteItems>
            {COLORS.map((color) => (
              <ColorPaletteItem color={color.value} key={color.name}>
                <ColorPaletteName>{color.name}</ColorPaletteName>
                <ColorPaletteValue>{color.value}</ColorPaletteValue>
              </ColorPaletteItem>
            ))}
          </ColorPaletteItems>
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
