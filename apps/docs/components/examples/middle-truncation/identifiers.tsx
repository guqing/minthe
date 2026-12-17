"use client"

import { MiddleTruncation } from "@minthe/ui/middle-truncation"

export function MiddleTruncationIdentifiersDemo() {
  return (
    <dl className="grid w-full max-w-80 grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-13-regular">
      <dt className="text-text-main-base">API key</dt>
      <dd className="flex min-w-0">
        <MiddleTruncation className="font-mono text-13-mono text-text-main-strong">
          sk_sample_51NfQx2KZbV8cY3pLmT9uWqR4sD7eH1jG6aB0nC5vX8zY2
        </MiddleTruncation>
      </dd>
      <dt className="text-text-main-base">Owner</dt>
      <dd className="flex min-w-0">
        <MiddleTruncation className="text-text-main-strong">
          hannah.okafor+notifications@mintlify-engineering.example.com
        </MiddleTruncation>
      </dd>
      <dt className="text-text-main-base">Endpoint</dt>
      <dd className="flex min-w-0">
        <MiddleTruncation className="text-text-main-strong">
          https://docs.mintlify.com/api-reference/endpoint/get-deployment-status
        </MiddleTruncation>
      </dd>
    </dl>
  )
}
