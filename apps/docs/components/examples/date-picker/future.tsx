"use client";

import { DatePicker } from "@minthe-ui/ui/date-picker";
import { useState } from "react";

const FutureExample = () => {
  const [expires, setExpires] = useState<string | null>(null);

  return (
    <DatePicker.Root
      className="w-60"
      max="2099-12-31"
      name="expires"
      onValueChange={setExpires}
      value={expires}
    >
      <DatePicker.Header>
        <DatePicker.Label>
          Expires on
          <DatePicker.Optional>(Optional)</DatePicker.Optional>
        </DatePicker.Label>
      </DatePicker.Header>
      <DatePicker.Trigger size="base" />
      <DatePicker.Description>
        {expires === null
          ? "The key never expires."
          : `Stops working on ${expires}.`}
      </DatePicker.Description>
      <DatePicker.Portal>
        <DatePicker.Positioner>
          <DatePicker.Popup>
            <DatePicker.Calendar />
          </DatePicker.Popup>
        </DatePicker.Positioner>
      </DatePicker.Portal>
    </DatePicker.Root>
  );
};

export default FutureExample;
