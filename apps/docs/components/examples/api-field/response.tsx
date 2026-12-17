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

export function ApiFieldResponseDemo() {
  return (
    <ApiField className="w-full max-w-xl">
      <ApiFieldHeader>
        <ApiFieldName>status</ApiFieldName>
        <ApiFieldType>enum</ApiFieldType>
        <ApiFieldBadges className="ml-auto">
          <Badge variant="success" size="small">
            Required
          </Badge>
        </ApiFieldBadges>
      </ApiFieldHeader>
      <ApiFieldDescription>
        Current lifecycle state of the deployment.
      </ApiFieldDescription>
      <ApiFieldFooter>
        <ApiFieldMeta label="Enum">active | paused | archived</ApiFieldMeta>
      </ApiFieldFooter>
      <ApiFieldFooter>
        <ApiFieldMeta label="Read only">true</ApiFieldMeta>
      </ApiFieldFooter>
    </ApiField>
  )
}
