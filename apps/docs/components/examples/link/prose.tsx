"use client";

import { Link } from "@minthe-ui/ui/link";

const ProseExample = () => (
  <p className="text-15-regular text-text-main-base">
    Add your domain in <Link href="#settings">Settings</Link>, then follow the{" "}
    <Link
      href="https://www.cloudflare.com/learning/dns/dns-records/dns-cname-record/"
      iconRight
      rel="noreferrer"
      target="_blank"
    >
      CNAME guide
    </Link>
    .
  </p>
);

export default ProseExample;