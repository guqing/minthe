"use client"

import { Button } from "@minthe-ui/ui/button";
import { Divider } from "@minthe-ui/ui/divider";

const LabelExample = () => (
  <div className="flex w-full max-w-80 flex-col gap-3">
    <Button className="w-full" size="base" variant="secondary">
      Continue with GitHub
    </Button>
    <Divider variant="solid">or</Divider>
    <Button className="w-full" size="base" variant="primary">
      Continue with email
    </Button>
  </div>
);

export default LabelExample;
