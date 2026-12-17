"use client"

import { Highlight } from "@minthe/ui/highlight"
import { Link } from "@minthe/ui/link"

export function HighlightProseDemo() {
  return (
    <div className="folium max-w-120">
      <p>
        <Highlight color="red">Never commit secrets</Highlight>, keep{" "}
        <Highlight background="orange">branches short</Highlight>, and read the{" "}
        <Highlight background="violet" color="violet">
          <Link href="#setup">setup guide</Link> before <code>mint dev</code>
        </Highlight>
        .
      </p>
    </div>
  )
}
