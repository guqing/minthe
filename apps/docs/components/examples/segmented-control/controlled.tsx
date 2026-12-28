"use client";

import { SegmentedControl } from "@minthe-ui/ui/segmented-control";
import { useState } from "react";

const PLANS = [
  { label: "Monthly", price: "$300 per month", value: "monthly" },
  { label: "Yearly", price: "$250 per month, billed yearly", value: "yearly" },
];

const ControlledExample = () => {
  const [period, setPeriod] = useState("yearly");

  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl.Root
        aria-label="Billing period"
        onValueChange={setPeriod}
        value={period}
      >
        {PLANS.map((plan) => (
          <SegmentedControl.Item key={plan.value} value={plan.value}>
            {plan.label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl.Root>
      <p className="text-14-regular text-text-main-base tabular-nums">
        Pro: {PLANS.find((plan) => plan.value === period)?.price}
      </p>
    </div>
  );
};

export default ControlledExample;