"use client";

import { Radio } from "@minthe-ui/ui/radio";

const CardsExample = () => (
  <Radio.Field className="w-full max-w-80" name="region">
    <Radio.Group defaultValue="us">
      <Radio.Legend>Hosting region</Radio.Legend>
      <Radio.Option variant="card">
        <Radio.Root value="us">
          <Radio.Indicator />
        </Radio.Root>
        <Radio.Content>
          <Radio.Header>
            <Radio.Label>United States</Radio.Label>
          </Radio.Header>
          <Radio.Description>
            Served from Virginia and Oregon.
          </Radio.Description>
        </Radio.Content>
      </Radio.Option>
      <Radio.Option variant="card">
        <Radio.Root value="eu">
          <Radio.Indicator />
        </Radio.Root>
        <Radio.Content>
          <Radio.Header>
            <Radio.Label>European Union</Radio.Label>
          </Radio.Header>
          <Radio.Description>
            Served from Frankfurt and Dublin.
          </Radio.Description>
        </Radio.Content>
      </Radio.Option>
      <Radio.Option disabled variant="card">
        <Radio.Root value="edge">
          <Radio.Indicator />
        </Radio.Root>
        <Radio.Content>
          <Radio.Header>
            <Radio.Label>Edge</Radio.Label>
          </Radio.Header>
          <Radio.Description>Not available on this plan.</Radio.Description>
        </Radio.Content>
      </Radio.Option>
    </Radio.Group>
  </Radio.Field>
);

export default CardsExample;