"use client";

import { Highlight } from "@minthe-ui/ui/highlight";
import type {
  HighlightBackground,
  HighlightColor,
} from "@minthe-ui/ui/highlight";

const COLORS: HighlightColor[] = [
  "red",
  "orange",
  "green",
  "blue",
  "violet",
  "plum",
];
const BACKGROUNDS: HighlightBackground[] = ["gray", ...COLORS];

const PaletteExample = () => (
  <div className="flex flex-col gap-3 text-15-regular text-text-main-strong">
    <p className="flex flex-wrap gap-3 max-sm:justify-center @max-xs:mx-auto @max-xs:max-w-40">
      {COLORS.map((color) => (
        <Highlight color={color} key={color}>
          {color}
        </Highlight>
      ))}
    </p>
    <p className="flex flex-wrap gap-3 max-sm:justify-center @max-xs:mx-auto @max-xs:max-w-50">
      {BACKGROUNDS.map((background) => (
        <Highlight background={background} key={background}>
          {background}
        </Highlight>
      ))}
    </p>
    <p className="flex flex-wrap gap-3 max-sm:justify-center @max-xs:mx-auto @max-xs:max-w-40">
      {COLORS.map((color) => (
        <Highlight background={color} color={color} key={color}>
          {color}
        </Highlight>
      ))}
    </p>
  </div>
);

export default PaletteExample;