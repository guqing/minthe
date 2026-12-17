"use client"

import NextImage from "next/image"
import { ArrowRight, Lock, Sparkles } from "lucide-react"
import { Button } from "@minthe/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
} from "@minthe/ui/card"

const COVER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='280'%3E%3Crect width='640' height='280' fill='rgb(76%2C187%2C165)'/%3E%3Crect x='32' y='32' width='240' height='20' rx='4' fill='white' fill-opacity='0.85'/%3E%3Crect x='32' y='72' width='160' height='12' rx='4' fill='white' fill-opacity='0.55'/%3E%3C/svg%3E"

export function CardDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-3 sm:grid-cols-2">
      <Card>
        <CardHeader icon={<Lock />}>
          <CardTitle>Private pages</CardTitle>
          <CardDescription>
            Only invited teammates can open drafts.
          </CardDescription>
          <CardAction>
            <Sparkles className="size-4 text-icon" aria-hidden="true" />
          </CardAction>
        </CardHeader>
        <CardFooter>
          <Button variant="secondary" size="small">
            Manage access
            <ArrowRight />
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardMedia>
          <NextImage
            src={COVER}
            alt="Abstract cover"
            width={640}
            height={280}
            unoptimized
            className="h-24 w-full object-cover"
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

export function CardStretchedLinkDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-3 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle href="#stretched-card" stretched>
            Getting started
          </CardTitle>
          <CardDescription>
            The whole card is clickable through the title link.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <span className="text-meta-sm text-muted-foreground">
            Updated 2 days ago
          </span>
          <ArrowRight className="ml-auto size-4 text-icon" aria-hidden="true" />
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle href="#components">Components</CardTitle>
          <CardDescription>
            A normal inline title link without stretched click area.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
