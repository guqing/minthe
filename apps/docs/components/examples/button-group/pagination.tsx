import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@minthe/ui/button";
import { ButtonGroup } from "@minthe/ui/button-group";

const PaginationExample = () => (
  <div className="flex items-center gap-3">
    <span className="text-14-regular text-text-main-weak tabular-nums">
      1–20 of 148
    </span>
    <ButtonGroup>
      <Button
        aria-label="Previous page"
        disabled
        iconLeft={<ArrowLeft className="rtl:rotate-180" strokeWidth={1.5} />}
        shape="square"
        size="base"
        variant="secondary"
      />
      <Button
        aria-label="Next page"
        iconLeft={<ArrowRight className="rtl:rotate-180" strokeWidth={1.5} />}
        shape="square"
        size="base"
        variant="secondary"
      />
    </ButtonGroup>
  </div>
);

export default PaginationExample;
