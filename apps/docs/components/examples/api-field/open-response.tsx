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
  ApiFieldSummary,
  ApiFieldTrigger,
  ApiFieldType,
} from "@minthe/ui/api-field"

export function ApiFieldOpenResponseDemo() {
  return (
    <ApiFieldList className="w-full max-w-160">
      <ApiField defaultOpen>
        <ApiFieldCard>
          <ApiFieldContent>
            <ApiFieldHeader>
              <ApiFieldName>deployment</ApiFieldName>
              <ApiFieldType>object</ApiFieldType>
            </ApiFieldHeader>
            <ApiFieldDescription>The latest deployment.</ApiFieldDescription>
          </ApiFieldContent>
          <ApiFieldSummary>
            <ApiFieldNames>id, status</ApiFieldNames>
            <ApiFieldTrigger>Show 2 children</ApiFieldTrigger>
          </ApiFieldSummary>
        </ApiFieldCard>
        <ApiFieldPanel aria-label="Children of deployment">
          <ApiFieldList>
            <ApiField>
              <ApiFieldCard>
                <ApiFieldContent>
                  <ApiFieldHeader>
                    <ApiFieldName>id</ApiFieldName>
                    <ApiFieldType>string</ApiFieldType>
                  </ApiFieldHeader>
                  <ApiFieldDescription>
                    The deployment ID.
                  </ApiFieldDescription>
                </ApiFieldContent>
              </ApiFieldCard>
            </ApiField>
            <ApiField>
              <ApiFieldCard>
                <ApiFieldContent>
                  <ApiFieldHeader>
                    <ApiFieldName>status</ApiFieldName>
                    <ApiFieldType>enum&lt;string&gt;</ApiFieldType>
                  </ApiFieldHeader>
                  <ApiFieldDescription>
                    Queued, building, ready, or failed.
                  </ApiFieldDescription>
                </ApiFieldContent>
              </ApiFieldCard>
            </ApiField>
          </ApiFieldList>
          <ApiFieldClose>Hide deployment</ApiFieldClose>
        </ApiFieldPanel>
      </ApiField>
    </ApiFieldList>
  )
}
