"use client"

import { Checkbox } from "@minthe-ui/ui/checkbox";

const ENVIRONMENTS = [
  {
    checked: true,
    description: "Updates will affect your live site.",
    label: "Production",
    value: "production",
  },
  {
    checked: false,
    description: "A private copy for review.",
    label: "Staging",
    value: "staging",
  },
];

const CardsExample = () => (
  <div className="flex w-full max-w-80 flex-col gap-2">
    {ENVIRONMENTS.map((environment) => (
      <Checkbox.Field
        key={environment.value}
        name={environment.value}
        variant="card"
      >
        <Checkbox.Root defaultChecked={environment.checked}>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Checkbox.Content>
          <Checkbox.Header>
            <Checkbox.Label>{environment.label}</Checkbox.Label>
          </Checkbox.Header>
          <Checkbox.Description>{environment.description}</Checkbox.Description>
        </Checkbox.Content>
      </Checkbox.Field>
    ))}
  </div>
);

export default CardsExample;
