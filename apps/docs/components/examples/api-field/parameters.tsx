"use client"

import { Sunset } from "lucide-react"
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
            <Badge variant="secondary" size="small">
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
                  variant="warning"
                  size="small"
                >
                  <Sunset aria-hidden="true" />
                </Badge>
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
