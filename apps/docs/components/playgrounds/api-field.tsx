"use client"

import { useState } from "react"
import {
  ApiField,
  ApiFieldBadges,
  ApiFieldCard,
  ApiFieldChin,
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
import { Badge } from "@minthe/ui/badge"
import { PlaygroundPanel } from "@/components/playground/playground-panel"

const Sunset = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      clipRule="evenodd"
      d="M2.5 8.67a.5.5 0 0 1-.5-.5V8a6 6 0 0 1 12 0v.17a.5.5 0 0 1-.5.5h-11ZM.67 10.83a.5.5 0 0 1 .5-.5h13.66a.5.5 0 0 1 0 1H1.17a.5.5 0 0 1-.5-.5ZM4 13.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)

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
  const [required, setRequired] = useState(true)
  const [deprecated, setDeprecated] = useState(false)
  const [chin, setChin] = useState(false)
  const [children, setChildren] = useState(false)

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
                    project
                    {required ? (
                      <ApiFieldRequired>required</ApiFieldRequired>
                    ) : null}
                  </ApiFieldName>
                  <ApiFieldType>object, Body</ApiFieldType>
                  {deprecated ? (
                    <ApiFieldBadges>
                      <Badge
                        aria-label="Deprecated"
                        color="warning"
                        icon={<Sunset />}
                        size="inline"
                      />
                    </ApiFieldBadges>
                  ) : null}
                </ApiFieldHeader>
                <ApiFieldDescription>
                  The project to update.
                </ApiFieldDescription>
              </ApiFieldContent>
              {chin ? (
                <ApiFieldChin>
                  <Badge color="gray" size="inline" type="color">
                    Max 100
                  </Badge>
                </ApiFieldChin>
              ) : null}
              {children ? (
                <ApiFieldSummary>
                  <ApiFieldNames>id, status</ApiFieldNames>
                  <ApiFieldTrigger>Show 2 children</ApiFieldTrigger>
                </ApiFieldSummary>
              ) : null}
            </ApiFieldCard>
            {children ? (
              <ApiFieldPanel aria-label="Children of project">
                <ApiFieldList>
                  <ApiField>
                    <ApiFieldCard>
                      <ApiFieldContent>
                        <ApiFieldHeader>
                          <ApiFieldName>id</ApiFieldName>
                          <ApiFieldType>string</ApiFieldType>
                        </ApiFieldHeader>
                        <ApiFieldDescription>
                          The project ID.
                        </ApiFieldDescription>
                      </ApiFieldContent>
                    </ApiFieldCard>
                  </ApiField>
                  <ApiField>
                    <ApiFieldCard>
                      <ApiFieldContent>
                        <ApiFieldHeader>
                          <ApiFieldName>status</ApiFieldName>
                          <ApiFieldType>string</ApiFieldType>
                        </ApiFieldHeader>
                        <ApiFieldDescription>
                          Ready, building, or failed.
                        </ApiFieldDescription>
                      </ApiFieldContent>
                    </ApiFieldCard>
                  </ApiField>
                </ApiFieldList>
                <ApiFieldClose>Hide project</ApiFieldClose>
              </ApiFieldPanel>
            ) : null}
          </ApiField>
        </ApiFieldList>
      }
      controls={[
        {
          type: "switch",
          label: "required",
          checked: required,
          onChange: setRequired,
        },
        {
          type: "switch",
          label: "deprecated",
          checked: deprecated,
          onChange: setDeprecated,
        },
        {
          type: "switch",
          label: "chin",
          checked: chin,
          onChange: setChin,
        },
        {
          type: "switch",
          label: "children",
          checked: children,
          onChange: setChildren,
        },
      ]}
    />
  )
}
