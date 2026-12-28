"use client"

import { ApiField } from "@minthe-ui/ui/api-field";

const OpenResponseExample = () => (
  <ApiField.List className="w-full max-w-160">
    <ApiField.Root defaultOpen>
      <ApiField.Card>
        <ApiField.Content>
          <ApiField.Header>
            <ApiField.Name>deployment</ApiField.Name>
            <ApiField.Type>object</ApiField.Type>
          </ApiField.Header>
          <ApiField.Description>The latest deployment.</ApiField.Description>
        </ApiField.Content>
        <ApiField.Summary>
          <ApiField.Names>id, status</ApiField.Names>
          <ApiField.Trigger>Show 2 children</ApiField.Trigger>
        </ApiField.Summary>
      </ApiField.Card>
      <ApiField.Panel aria-label="Children of deployment">
        <ApiField.List>
          <ApiField.Root>
            <ApiField.Card>
              <ApiField.Content>
                <ApiField.Header>
                  <ApiField.Name>id</ApiField.Name>
                  <ApiField.Type>string</ApiField.Type>
                </ApiField.Header>
                <ApiField.Description>The deployment ID.</ApiField.Description>
              </ApiField.Content>
            </ApiField.Card>
          </ApiField.Root>
          <ApiField.Root>
            <ApiField.Card>
              <ApiField.Content>
                <ApiField.Header>
                  <ApiField.Name>status</ApiField.Name>
                  <ApiField.Type>enum&lt;string&gt;</ApiField.Type>
                </ApiField.Header>
                <ApiField.Description>
                  Queued, building, ready, or failed.
                </ApiField.Description>
              </ApiField.Content>
            </ApiField.Card>
          </ApiField.Root>
        </ApiField.List>
        <ApiField.Close>Hide deployment</ApiField.Close>
      </ApiField.Panel>
    </ApiField.Root>
  </ApiField.List>
);

export default OpenResponseExample;
