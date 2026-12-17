"use client"

import {
  ApiField,
  ApiFieldCard,
  ApiFieldContent,
  ApiFieldDescription,
  ApiFieldHeader,
  ApiFieldList,
  ApiFieldName,
  ApiFieldRequired,
  ApiFieldType,
} from "@minthe/ui/api-field"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const code = `import {
  ApiField,
  ApiFieldCard,
  ApiFieldContent,
  ApiFieldDescription,
  ApiFieldHeader,
  ApiFieldList,
  ApiFieldName,
  ApiFieldRequired,
  ApiFieldType,
} from "@minthe/ui/api-field";

<ApiFieldList className="w-full max-w-120">
  <ApiField>
    <ApiFieldCard>
      <ApiFieldContent>
        <ApiFieldHeader>
          <ApiFieldName>
            project<ApiFieldRequired>required</ApiFieldRequired>
          </ApiFieldName>
          <ApiFieldType>object, Body</ApiFieldType>
        </ApiFieldHeader>
        <ApiFieldDescription>The project to update.</ApiFieldDescription>
      </ApiFieldContent>
    </ApiFieldCard>
  </ApiField>
</ApiFieldList>`

export function ApiFieldPlayground() {
  return (
    <PlaygroundPanel
      ariaLabel="API field playground preview"
      language="tsx"
      code={code}
      preview={
        <ApiFieldList className="w-full max-w-120">
          <ApiField>
            <ApiFieldCard>
              <ApiFieldContent>
                <ApiFieldHeader>
                  <ApiFieldName>
                    project<ApiFieldRequired>required</ApiFieldRequired>
                  </ApiFieldName>
                  <ApiFieldType>object, Body</ApiFieldType>
                </ApiFieldHeader>
                <ApiFieldDescription>
                  The project to update.
                </ApiFieldDescription>
              </ApiFieldContent>
            </ApiFieldCard>
          </ApiField>
        </ApiFieldList>
      }
    />
  )
}
