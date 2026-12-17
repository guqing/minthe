"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardImage,
  CardTitle,
} from "@minthe/ui/card"
import { Link } from "@minthe/ui/link"

export function CardImageDemo() {
  return (
    <Card className="w-full max-w-88" variant="background">
      <CardImage>
        <img
          alt=""
          height={312}
          loading="lazy"
          src="/dialog/announcement.jpg"
          width={800}
        />
      </CardImage>
      <CardContent>
        <CardTitle>
          <h3>Changelog</h3>
        </CardTitle>
        <CardDescription>Every release and what shipped in it.</CardDescription>
        <CardFooter>
          <Link href="#changelog">Read the changelog</Link>
        </CardFooter>
      </CardContent>
    </Card>
  )
}
