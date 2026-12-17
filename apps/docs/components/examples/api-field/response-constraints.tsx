"use client"

import { Badge } from "@minthe/ui/badge"
import {
  ApiField,
  ApiFieldBadges,
  ApiFieldDescription,
  ApiFieldFooter,
  ApiFieldHeader,
  ApiFieldMeta,
  ApiFieldName,
  ApiFieldType,
} from "@minthe/ui/api-field"

export function ApiFieldResponseConstraintsDemo() {
  return (
    <ApiField className="w-full max-w-xl">
      <ApiFieldHeader>
        <ApiFieldName>created_at</ApiFieldName>
        <ApiFieldType>timestamp</ApiFieldType>
        <ApiFieldBadges className="ml-auto">
          <Badge variant="success" size="small">
            Required
          </Badge>
        </ApiFieldBadges>
      </ApiFieldHeader>
      <ApiFieldDescription>
        Time the deployment was created, in UTC.
      </ApiFieldDescription>
      <ApiFieldFooter>
        <ApiFieldMeta label="Format">RFC 3339</ApiFieldMeta>
      </ApiFieldFooter>
      <ApiFieldFooter>
        <ApiFieldMeta label="Read only">true</ApiFieldMeta>
      </ApiFieldFooter>
    </ApiField>
  )
}
