"use client"

import {
  ApiField,
  ApiFieldCard,
  ApiFieldClose,
  ApiFieldContent,
  ApiFieldDescription,
  ApiFieldHeader,
  ApiFieldList,
  ApiFieldName,
  ApiFieldNames,
  ApiFieldPanel,
  ApiFieldRequired,
  ApiFieldSummary,
  ApiFieldTrigger,
  ApiFieldType,
} from "@minthe/ui/api-field"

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
]

export function ApiFieldNestedDemo() {
  return (
    <ApiFieldList className="w-full max-w-160">
      <ApiField>
        <ApiFieldCard>
          <ApiFieldContent>
            <ApiFieldHeader>
              <ApiFieldName>
                redirects<ApiFieldRequired>required</ApiFieldRequired>
              </ApiFieldName>
              <ApiFieldType>object[], Body</ApiFieldType>
            </ApiFieldHeader>
            <ApiFieldDescription>
              Redirects to apply on publish.
            </ApiFieldDescription>
          </ApiFieldContent>
          <ApiFieldSummary>
            <ApiFieldNames>source*, destination*, permanent</ApiFieldNames>
            <ApiFieldTrigger>Show 3 children</ApiFieldTrigger>
          </ApiFieldSummary>
        </ApiFieldCard>
        <ApiFieldPanel aria-label="Children of redirects">
          <ApiFieldList>
            {CHILDREN.map((child) => (
              <ApiField key={child.name}>
                <ApiFieldCard>
                  <ApiFieldContent>
                    <ApiFieldHeader>
                      <ApiFieldName>
                        {child.name}
                        {child.required ? (
                          <ApiFieldRequired>required</ApiFieldRequired>
                        ) : null}
                      </ApiFieldName>
                      <ApiFieldType>{child.type}</ApiFieldType>
                    </ApiFieldHeader>
                    <ApiFieldDescription>
                      {child.description}
                    </ApiFieldDescription>
                  </ApiFieldContent>
                </ApiFieldCard>
              </ApiField>
            ))}
          </ApiFieldList>
          <ApiFieldClose>Hide redirects</ApiFieldClose>
        </ApiFieldPanel>
      </ApiField>
    </ApiFieldList>
  )
}
