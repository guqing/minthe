"use client";

import { Combobox } from "@minthe-ui/ui/combobox";

type Member = { label: string; value: string };

const MEMBERS: Member[] = [
  { label: "Ada Rowan", value: "ada" },
  { label: "Bram Holt", value: "bram" },
  { label: "Cleo Varga", value: "cleo" },
  { label: "Dev Anand", value: "dev" },
];

const InvalidExample = () => (
  <Combobox.Field className="w-60" invalid name="reviewer">
    <Combobox.Header>
      <Combobox.Label>Reviewer</Combobox.Label>
    </Combobox.Header>
    <Combobox.Root items={MEMBERS}>
      <Combobox.InputGroup size="small">
        <Combobox.Input placeholder="Search members" />
        <Combobox.Clear />
        <Combobox.Trigger />
      </Combobox.InputGroup>
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup>
            <Combobox.Empty>No one found.</Combobox.Empty>
            <Combobox.List>
              {(member: Member) => (
                <Combobox.Item key={member.value} value={member}>
                  <Combobox.ItemIndicator />
                  <Combobox.ItemText>{member.label}</Combobox.ItemText>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
    <Combobox.Description>We email them a request.</Combobox.Description>
    <Combobox.Error match>Pick a reviewer.</Combobox.Error>
  </Combobox.Field>
);

export default InvalidExample;
