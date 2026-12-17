"use client"

import { Button } from "@minthe/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
} from "@minthe/ui/card"

const COVER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='280'%3E%3Crect width='640' height='280' fill='rgb(76%2C187%2C165)'/%3E%3Crect x='32' y='32' width='240' height='20' rx='4' fill='white' fill-opacity='0.85'/%3E%3Crect x='32' y='72' width='160' height='12' rx='4' fill='white' fill-opacity='0.55'/%3E%3C/svg%3E"

export function CardMediaDemo() {
  return (
    <div className="w-full max-w-sm">
      <Card>
        <CardMedia>
          <img
            src={COVER}
            alt="Abstract cover"
            className="h-28 w-full object-cover"
          />
        </CardMedia>
        <CardHeader>
          <CardTitle>Release notes</CardTitle>
          <CardDescription>What changed in the latest release.</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button variant="secondary" size="small">
            Read notes
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
