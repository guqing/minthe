"use client";

import { Checkbox } from "@minthe-ui/ui/checkbox";
import { useState } from "react";

const PAGES = ["Introduction", "Quickstart", "API reference"];

const SelectAllExample = () => {
  const [checked, setChecked] = useState([true, false, false]);
  const all = checked.every(Boolean);
  const some = checked.some(Boolean);

  return (
    <div className="flex w-fit max-w-80 flex-col gap-3">
      <Checkbox.Field>
        <Checkbox.Root
          checked={all}
          indeterminate={some && !all}
          onCheckedChange={(next) => {
            setChecked(checked.map(() => next));
          }}
        >
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Checkbox.Content>
          <Checkbox.Header>
            <Checkbox.Label>All pages</Checkbox.Label>
          </Checkbox.Header>
        </Checkbox.Content>
      </Checkbox.Field>
      <div className="flex flex-col gap-3 ps-6">
        {PAGES.map((page, index) => (
          <Checkbox.Field key={page}>
            <Checkbox.Root
              checked={checked[index]}
              onCheckedChange={(next) => {
                setChecked(
                  checked.map((value, i) => (i === index ? next : value))
                );
              }}
            >
              <Checkbox.Indicator />
            </Checkbox.Root>
            <Checkbox.Content>
              <Checkbox.Header>
                <Checkbox.Label>{page}</Checkbox.Label>
              </Checkbox.Header>
            </Checkbox.Content>
          </Checkbox.Field>
        ))}
      </div>
    </div>
  );
};

export default SelectAllExample;
