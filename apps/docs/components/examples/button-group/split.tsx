import { ChevronsUpDown } from "lucide-react";
import { Button } from "@minthe/ui/button";
import { ButtonGroup } from "@minthe/ui/button-group";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@minthe/ui/menu";

const SplitExample = () => (
  <ButtonGroup>
    <Button size="base" variant="primary">
      Publish
    </Button>
    <Menu>
      <MenuTrigger
        render={
          <Button
            aria-label="More publish options"
            iconLeft={<ChevronsUpDown strokeWidth={1.5} />}
            shape="square"
            size="base"
            variant="primary"
          />
        }
      />
      <MenuContent align="end">
        <MenuItem>Publish and notify</MenuItem>
        <MenuItem>Schedule</MenuItem>
        <MenuItem>Save as draft</MenuItem>
      </MenuContent>
    </Menu>
  </ButtonGroup>
);

export default SplitExample;
