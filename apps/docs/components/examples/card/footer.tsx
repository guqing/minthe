"use client"

import { Globe } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardIcon,
  CardTitle,
} from "@minthe/ui/card"
import { Link } from "@minthe/ui/link"

export function CardFooterDemo() {
  return (
    <Card className="w-full max-w-88" variant="separator">
      <CardIcon>
        <Globe />
      </CardIcon>
      <CardContent>
        <CardTitle>
          <h3>Custom domain</h3>
        </CardTitle>
        <CardDescription>Point your own domain at your docs.</CardDescription>
        <CardFooter>
          <Link href="#custom-domain">Set up a domain</Link>
        </CardFooter>
      </CardContent>
    </Card>
  )
}
