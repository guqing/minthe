"use client";

import { Badge } from "@minthe-ui/ui/badge";
import { Button } from "@minthe-ui/ui/button";
import { ButtonGroup } from "@minthe-ui/ui/button-group";
import { useState } from "react";

type IconProps = { children: React.ReactNode; className?: string };

const Icon = ({ children, className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 16 16"
    width="16"
  >
    {children}
  </svg>
);

const Cross = () => (
  <Icon>
    <path d="M4.17 4.17L11.83 11.83M11.83 4.17L4.17 11.83" />
  </Icon>
);

const FILTERS = ["Guides", "API", "Changelog"];

const FilterChipsExample = () => {
  const [filters, setFilters] = useState(FILTERS);
  const remove = (filter: string) => {
    setFilters((current) => current.filter((item) => item !== filter));
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {filters.map((filter) => (
        <ButtonGroup key={filter}>
          <Badge size="base" type="color">
            {filter}
          </Badge>
          <Button
            aria-label={`Remove ${filter} filter`}
            onClick={() => {
              remove(filter);
            }}
            shape="square"
            size="small"
            variant="tertiary"
          >
            <Cross />
          </Button>
        </ButtonGroup>
      ))}
      {filters.length === 0 ? (
        <Button
          onClick={() => {
            setFilters(FILTERS);
          }}
          size="small"
          variant="ghost"
        >
          Reset filters
        </Button>
      ) : null}
    </div>
  );
};

export default FilterChipsExample;
