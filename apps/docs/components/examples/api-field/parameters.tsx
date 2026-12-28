"use client"

import { ApiField } from "@minthe-ui/ui/api-field";
import { Badge } from "@minthe-ui/ui/badge";

const Sunset = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      clipRule="evenodd"
      d="M2.5 8.67a.5.5 0 0 1-.5-.5V8a6 6 0 0 1 12 0v.17a.5.5 0 0 1-.5.5h-11ZM.67 10.83a.5.5 0 0 1 .5-.5h13.66a.5.5 0 0 1 0 1H1.17a.5.5 0 0 1-.5-.5ZM4 13.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
);

const ParametersExample = () => (
  <ApiField.List className="w-full max-w-160">
    <ApiField.Root>
      <ApiField.Card>
        <ApiField.Content>
          <ApiField.Header>
            <ApiField.Name>
              projectId<ApiField.Required>required</ApiField.Required>
            </ApiField.Name>
            <ApiField.Type>string, Path</ApiField.Type>
          </ApiField.Header>
          <ApiField.Description>The project to update.</ApiField.Description>
        </ApiField.Content>
      </ApiField.Card>
    </ApiField.Root>
    <ApiField.Root>
      <ApiField.Card>
        <ApiField.Content>
          <ApiField.Header>
            <ApiField.Name>limit</ApiField.Name>
            <ApiField.Type>integer, Query</ApiField.Type>
          </ApiField.Header>
          <ApiField.Description>Items to return.</ApiField.Description>
        </ApiField.Content>
        <ApiField.Chin>
          <Badge color="gray" size="inline" type="color">
            Max 100
          </Badge>
        </ApiField.Chin>
      </ApiField.Card>
    </ApiField.Root>
    <ApiField.Root>
      <ApiField.Card>
        <ApiField.Content>
          <ApiField.Header>
            <ApiField.Name>subdomain</ApiField.Name>
            <ApiField.Type>string, Body</ApiField.Type>
            <ApiField.Badges>
              <Badge
                aria-label="Deprecated"
                color="warning"
                icon={<Sunset />}
                size="inline"
              />
            </ApiField.Badges>
          </ApiField.Header>
          <ApiField.Description>Use customDomain instead.</ApiField.Description>
        </ApiField.Content>
      </ApiField.Card>
    </ApiField.Root>
  </ApiField.List>
);

export default ParametersExample;
