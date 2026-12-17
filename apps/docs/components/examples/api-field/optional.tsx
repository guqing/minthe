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

export function ApiFieldOptionalDemo() {
  return (
    <ApiField className="w-full max-w-xl">
      <ApiFieldHeader>
        <ApiFieldName>team_id</ApiFieldName>
        <ApiFieldType>string</ApiFieldType>
        <ApiFieldBadges className="ml-auto">
          <Badge variant="outline" size="small">
            Optional
          </Badge>
        </ApiFieldBadges>
      </ApiFieldHeader>
      <ApiFieldDescription>
        Limit results to a single team workspace.
      </ApiFieldDescription>
      <ApiFieldFooter>
        <ApiFieldMeta label="Query">?team_id=</ApiFieldMeta>
      </ApiFieldFooter>
    </ApiField>
  )
}
