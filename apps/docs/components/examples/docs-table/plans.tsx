"use client"

import { Badge } from "@minthe-ui/ui/badge";
import { Table } from "@minthe-ui/ui/docs-table";

const Clipboard = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M5.83 3.17H3.83C3.47 3.17 3.17 3.47 3.17 3.83V13.5C3.17 13.87 3.47 14.17 3.83 14.17H12.17C12.53 14.17 12.83 13.87 12.83 13.5V3.83C12.83 3.47 12.53 3.17 12.17 3.17H10.17"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M5.83 2.5C5.83 2.13 6.13 1.83 6.5 1.83H9.5C9.87 1.83 10.17 2.13 10.17 2.5V4.17C10.17 4.53 9.87 4.83 9.5 4.83H6.5C6.13 4.83 5.83 4.53 5.83 4.17V2.5Z"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const Check = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M2.44 8.44L5.78 11.78L13.56 4"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

const PLANS = [
  { key: "sk_free_4eC39H", name: "Free", status: "Beta" },
  { key: "sk_pro_9aF21K", name: "Pro", status: "Stable" },
  { key: "sk_ent_7bD45J", name: "Enterprise", status: "Stable" },
];

const PlansExample = () => (
  <Table.Root className="w-full" variant="minimal">
    <Table.Content aria-label="Plans">
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Plan</Table.HeaderCell>
          <Table.HeaderCell>Status</Table.HeaderCell>
          <Table.HeaderCell>Key</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {PLANS.map((plan) => (
          <Table.Row key={plan.name}>
            <Table.Cell variant="strong">{plan.name}</Table.Cell>
            <Table.Cell>
              <Badge size="inline">{plan.status}</Badge>
            </Table.Cell>
            <Table.Cell>
              <Table.Copy text={plan.key}>
                {plan.key}
                <Table.CopyIcon>
                  <Clipboard />
                </Table.CopyIcon>
                <Table.CopiedIcon>
                  <Check />
                </Table.CopiedIcon>
                <Table.CopyLabel>Copy the {plan.name} key</Table.CopyLabel>
                <Table.Copied>Copied</Table.Copied>
                <Table.CopyFailed>
                  Copy failed, the key is selected
                </Table.CopyFailed>
              </Table.Copy>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Content>
  </Table.Root>
);

export default PlansExample;
