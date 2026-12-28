"use client"

import { Card } from "@minthe-ui/ui/card";
import { Link } from "@minthe-ui/ui/link";

const ImageAndFooterExample = () => (
  <Card.Root className="w-full max-w-88" variant="background">
    <Card.Image>
      <img
        alt=""
        height={312}
        loading="lazy"
        src="/dialog/announcement.jpg"
        width={800}
      />
    </Card.Image>
    <Card.Content>
      <Card.Title>
        <h3>Changelog</h3>
      </Card.Title>
      <Card.Description>Every release and what shipped in it.</Card.Description>
      <Card.Footer>
        <Link href="#changelog">Read the changelog</Link>
      </Card.Footer>
    </Card.Content>
  </Card.Root>
);

export default ImageAndFooterExample;
