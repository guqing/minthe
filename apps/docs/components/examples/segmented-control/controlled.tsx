"use client";

import { useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "@minthe/ui/segmented-control";

const PLANS = [
  { label: "Monthly", price: "$300 per month", value: "monthly" },
  { label: "Yearly", price: "$250 per month, billed yearly", value: "yearly" },
];

const ControlledExample = () => {
  const [period, setPeriod] = useState("yearly");

  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl
        aria-label="Billing period"
        onValueChange={setPeriod}
        value={period}
      >
        {PLANS.map((plan) => (
          <SegmentedControlItem key={plan.value} value={plan.value}>
            {plan.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <p className="text-14-regular text-text-main-base tabular-nums">
        Pro: {PLANS.find((plan) => plan.value === period)?.price}
      </p>
    </div>
  );
};

export default ControlledExample;
