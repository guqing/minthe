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

export function ApiFieldDemo() {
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
        <ApiFieldMeta label="Enum">
          active | paused | archived
        </ApiFieldMeta>
      </ApiFieldFooter>
      <ApiFieldFooter>
        <ApiFieldMeta label="Read only">true</ApiFieldMeta>
      </ApiFieldFooter>
    </ApiField>
  )
}
