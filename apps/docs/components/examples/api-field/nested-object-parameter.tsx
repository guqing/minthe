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

export function ApiFieldNestedParameterDemo() {
  return (
    <ApiField className="w-full max-w-xl">
      <ApiFieldHeader>
        <ApiFieldName>metadata</ApiFieldName>
        <ApiFieldType>object</ApiFieldType>
        <ApiFieldBadges className="ml-auto">
          <Badge variant="outline" size="small">
            Optional
          </Badge>
        </ApiFieldBadges>
      </ApiFieldHeader>
      <ApiFieldDescription>
        Arbitrary key-value pairs stored with the deployment.
      </ApiFieldDescription>
      <ApiFieldFooter>
        <ApiFieldMeta label="Default">null</ApiFieldMeta>
      </ApiFieldFooter>
      <ApiFieldDisclosure>
        <ApiFieldDisclosureTrigger>
          Show 2 child fields
        </ApiFieldDisclosureTrigger>
        <ApiFieldDisclosureContent>
          <ApiFieldChildren>
            <ApiField>
              <ApiFieldHeader>
                <ApiFieldName>owner</ApiFieldName>
                <ApiFieldType>string</ApiFieldType>
                <ApiFieldBadges className="ml-auto">
                  <Badge variant="success" size="small">
                    Required
                  </Badge>
                </ApiFieldBadges>
              </ApiFieldHeader>
              <ApiFieldDescription>
                Email address of the deployment owner.
              </ApiFieldDescription>
            </ApiField>
            <ApiField>
              <ApiFieldHeader>
                <ApiFieldName>tags</ApiFieldName>
                <ApiFieldType>string[]</ApiFieldType>
                <ApiFieldBadges className="ml-auto">
                  <Badge variant="outline" size="small">
                    Optional
                  </Badge>
                </ApiFieldBadges>
              </ApiFieldHeader>
              <ApiFieldDescription>
                Labels used to filter deployments in the dashboard.
              </ApiFieldDescription>
            </ApiField>
          </ApiFieldChildren>
        </ApiFieldDisclosureContent>
      </ApiFieldDisclosure>
    </ApiField>
  )
}
