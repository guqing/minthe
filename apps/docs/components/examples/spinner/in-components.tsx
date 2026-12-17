import { Alert, AlertTitle } from "@minthe/ui/alert";
import { Badge } from "@minthe/ui/badge";
import { Spinner } from "@minthe/ui/spinner";

const InComponentsExample = () => (
  <div className="flex w-full max-w-100 flex-col items-start gap-3">
    <Badge color="info" icon={<Spinner />} size="base">
      Deploying…
    </Badge>
    <Alert>
      <Spinner />
      <AlertTitle>Importing 12 pages…</AlertTitle>
    </Alert>
  </div>
);

export default InComponentsExample;
