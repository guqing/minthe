"use client"

import { Badge } from "@minthe/ui/badge"
import {
  ApiField,
  ApiFieldBadges,
  ApiFieldChildren,
  ApiFieldDescription,
  ApiFieldDisclosure,
  ApiFieldDisclosureContent,
  ApiFieldDisclosureTrigger,
  ApiFieldFooter,
  ApiFieldHeader,
  ApiFieldMeta,
  ApiFieldName,
  ApiFieldType,
} from "@minthe/ui/api-field"

export function ApiFieldParameterDemo() {
  return (
    <ApiField className="w-full max-w-xl">
      <ApiFieldHeader>
        <ApiFieldName>cursor</ApiFieldName>
        <ApiFieldType>string</ApiFieldType>
        <ApiFieldBadges className="ml-auto">
          <Badge variant="outline" size="small">
            Optional
          </Badge>
        </ApiFieldBadges>
      </ApiFieldHeader>
      <ApiFieldDescription>
        Opaque pagination cursor returned by the previous response.
      </ApiFieldDescription>
      <ApiFieldFooter>
        <ApiFieldMeta label="Default">null</ApiFieldMeta>
        <ApiFieldMeta label="Query">?cursor=</ApiFieldMeta>
      </ApiFieldFooter>
      <ApiFieldDisclosure>
        <ApiFieldDisclosureTrigger>
          Show 1 child field
        </ApiFieldDisclosureTrigger>
        <ApiFieldDisclosureContent>
          <ApiFieldChildren>
            <ApiField>
              <ApiFieldHeader>
                <ApiFieldName>id</ApiFieldName>
                <ApiFieldType>string</ApiFieldType>
                <ApiFieldBadges className="ml-auto">
                  <Badge variant="success" size="small">
                    Required
                  </Badge>
                </ApiFieldBadges>
              </ApiFieldHeader>
              <ApiFieldDescription>
                Unique identifier encoded in the cursor.
              </ApiFieldDescription>
            </ApiField>
          </ApiFieldChildren>
        </ApiFieldDisclosureContent>
      </ApiFieldDisclosure>
    </ApiField>
  )
}
