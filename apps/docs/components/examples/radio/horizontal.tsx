"use client";

import { Radio } from "@minthe-ui/ui/radio";

const FORMATS = [
  { label: "Markdown", value: "md" },
  { label: "MDX", value: "mdx" },
  { label: "HTML", value: "html" },
];

const HorizontalExample = () => (
  <Radio.Field name="format">
    <Radio.Group
      aria-label="Export format"
      className="flex-row gap-5"
      defaultValue="mdx"
    >
      {FORMATS.map((format) => (
        <Radio.Option key={format.value}>
          <Radio.Root value={format.value}>
            <Radio.Indicator />
          </Radio.Root>
          <Radio.Content>
            <Radio.Header>
              <Radio.Label>{format.label}</Radio.Label>
            </Radio.Header>
          </Radio.Content>
        </Radio.Option>
      ))}
    </Radio.Group>
  </Radio.Field>
);

export default HorizontalExample;