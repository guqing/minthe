"use client"

import { Badge } from "@minthe/ui/badge"
import {
  ApiField,
  ApiFieldBadges,
  ApiFieldCard,
  ApiFieldChin,
  ApiFieldContent,
  ApiFieldDescription,
  ApiFieldHeader,
  ApiFieldList,
  ApiFieldName,
  ApiFieldRequired,
  ApiFieldType,
} from "@minthe/ui/api-field"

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
)

export function ApiFieldParametersDemo() {
  return (
    <ApiFieldList className="w-full max-w-160">
      <ApiField>
        <ApiFieldCard>
          <ApiFieldContent>
            <ApiFieldHeader>
              <ApiFieldName>
                projectId<ApiFieldRequired>required</ApiFieldRequired>
              </ApiFieldName>
              <ApiFieldType>string, Path</ApiFieldType>
            </ApiFieldHeader>
            <ApiFieldDescription>The project to update.</ApiFieldDescription>
          </ApiFieldContent>
        </ApiFieldCard>
      </ApiField>
      <ApiField>
        <ApiFieldCard>
          <ApiFieldContent>
            <ApiFieldHeader>
              <ApiFieldName>limit</ApiFieldName>
              <ApiFieldType>integer, Query</ApiFieldType>
            </ApiFieldHeader>
            <ApiFieldDescription>Items to return.</ApiFieldDescription>
          </ApiFieldContent>
          <ApiFieldChin>
            <Badge color="gray" size="inline" type="color">
              Max 100
            </Badge>
          </ApiFieldChin>
        </ApiFieldCard>
      </ApiField>
      <ApiField>
        <ApiFieldCard>
          <ApiFieldContent>
            <ApiFieldHeader>
              <ApiFieldName>subdomain</ApiFieldName>
              <ApiFieldType>string, Body</ApiFieldType>
              <ApiFieldBadges>
                <Badge
                  aria-label="Deprecated"
                  color="warning"
                  icon={<Sunset />}
                  size="inline"
                />
              </ApiFieldBadges>
            </ApiFieldHeader>
            <ApiFieldDescription>
              Use customDomain instead.
            </ApiFieldDescription>
          </ApiFieldContent>
        </ApiFieldCard>
      </ApiField>
    </ApiFieldList>
  )
}
