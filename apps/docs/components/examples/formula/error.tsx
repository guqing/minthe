"use client"

import { Formula } from "@minthe-ui/ui/formula";

const SOURCE = String.raw`\frac{1}{`;

const ErrorExample = () => (
  <p className="max-w-120 text-15-regular text-text-main-base">
    The total is{" "}
    <Formula.Error>
      <Formula.Label>Invalid formula: </Formula.Label>
      {SOURCE}
    </Formula.Error>
    .
  </p>
);

export default ErrorExample;
