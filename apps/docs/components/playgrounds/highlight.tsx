"use client";

import { useState } from "react";
import {
  Highlight,
  type HighlightBackground,
  type HighlightColor,
} from "@minthe-ui/ui/highlight";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

const COLORS: HighlightColor[] = [
  "red",
  "orange",
  "green",
  "blue",
  "violet",
  "plum",
];
const BACKGROUNDS: HighlightBackground[] = ["gray", ...COLORS];

export function HighlightPlayground() {
  const [color, setColor] = useState<HighlightColor | "none">("red");
  const [background, setBackground] = useState<HighlightBackground | "none">(
    "none",
  );

  const code = [
    'import { Highlight } from "@minthe-ui/ui/highlight"',
    "",
    `<Highlight${color === "none" ? "" : ` color="${color}"`}${background === "none" ? "" : ` background="${background}"`}>`,
    "  Never commit secrets to the repository",
    "</Highlight>",
  ].join("\n");

  return (
    <PlaygroundPanel
      ariaLabel="Highlight playground preview"
      code={code}
      preview={
        <div className="folium max-w-120">
          <p>
            Deploys run on every push.{" "}
            <Highlight
              color={color === "none" ? undefined : color}
              background={background === "none" ? undefined : background}
            >
              Never commit secrets to the repository
            </Highlight>
            .
          </p>
        </div>
      }
      controls={[
        {
          type: "select",
          label: "color",
          value: color,
          options: [
            { label: "none", value: "none" },
            ...COLORS.map((value) => ({ label: value, value })),
          ],
          onChange: (value) => setColor(value as HighlightColor | "none"),
        },
        {
          type: "select",
          label: "background",
          value: background,
          options: [
            { label: "none", value: "none" },
            ...BACKGROUNDS.map((value) => ({ label: value, value })),
          ],
          onChange: (value) =>
            setBackground(value as HighlightBackground | "none"),
        },
      ]}
    />
  );
}
