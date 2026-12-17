"use client"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@minthe/ui/card"

export function CardDefaultDemo() {
  return (
    <div className="w-full max-w-sm">
      <Card>
        <CardHeader>
          <CardTitle>Workspace settings</CardTitle>
          <CardDescription>
            Manage members, domains, and billing for this project.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
