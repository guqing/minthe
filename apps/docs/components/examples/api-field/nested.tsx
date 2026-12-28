"use client"

import { ApiField } from "@minthe-ui/ui/api-field";

const CHILDREN = [
  {
    description: "Path to redirect from.",
    name: "source",
    required: true,
    type: "string",
  },
  {
    description: "Path to redirect to.",
    name: "destination",
    required: true,
    type: "string",
  },
  {
    description: "Use a 308 instead of a 307.",
    name: "permanent",
    required: false,
    type: "boolean",
  },
];

const NestedExample = () => (
  <ApiField.List className="w-full max-w-160">
    <ApiField.Root>
      <ApiField.Card>
        <ApiField.Content>
          <ApiField.Header>
            <ApiField.Name>
              redirects<ApiField.Required>required</ApiField.Required>
            </ApiField.Name>
            <ApiField.Type>object[], Body</ApiField.Type>
          </ApiField.Header>
          <ApiField.Description>
            Redirects to apply on publish.
          </ApiField.Description>
        </ApiField.Content>
        <ApiField.Summary>
          <ApiField.Names>source*, destination*, permanent</ApiField.Names>
          <ApiField.Trigger>Show 3 children</ApiField.Trigger>
        </ApiField.Summary>
      </ApiField.Card>
      <ApiField.Panel aria-label="Children of redirects">
        <ApiField.List>
          {CHILDREN.map((child) => (
            <ApiField.Root key={child.name}>
              <ApiField.Card>
                <ApiField.Content>
                  <ApiField.Header>
                    <ApiField.Name>
                      {child.name}
                      {child.required ? (
                        <ApiField.Required>required</ApiField.Required>
                      ) : null}
                    </ApiField.Name>
                    <ApiField.Type>{child.type}</ApiField.Type>
                  </ApiField.Header>
                  <ApiField.Description>
                    {child.description}
                  </ApiField.Description>
                </ApiField.Content>
              </ApiField.Card>
            </ApiField.Root>
          ))}
        </ApiField.List>
        <ApiField.Close>Hide redirects</ApiField.Close>
      </ApiField.Panel>
    </ApiField.Root>
  </ApiField.List>
);

export default NestedExample;
