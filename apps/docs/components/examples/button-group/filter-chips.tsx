"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Badge } from "@minthe/ui/badge";
import { Button } from "@minthe/ui/button";
import { ButtonGroup } from "@minthe/ui/button-group";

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
            iconLeft={<X strokeWidth={1.5} />}
            onClick={() => {
              remove(filter);
            }}
            shape="square"
            size="small"
            variant="tertiary"
          />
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
