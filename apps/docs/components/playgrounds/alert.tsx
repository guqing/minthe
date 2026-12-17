"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  type AlertVariant,
} from "@minthe/ui/alert";
import { PlaygroundPanel } from "@/components/playground/playground-panel";

const variantOptions = [
  { label: "default", value: "default" },
  { label: "destructive", value: "destructive" },
  { label: "success", value: "success" },
  { label: "warning", value: "warning" },
  { label: "info", value: "info" },
];

function alertIconName(variant: AlertVariant) {
  if (variant === "destructive") return "CircleAlert";
  if (variant === "success") return "CircleCheck";
  if (variant === "warning") return "TriangleAlert";
  return "Info";
}

function AlertIcon({ variant }: { variant: AlertVariant }) {
  if (variant === "destructive") return <CircleAlert />;
  if (variant === "success") return <CircleCheck />;
  if (variant === "warning") return <TriangleAlert />;
  return <Info />;
}

export function AlertPlayground() {
  const [variant, setVariant] = useState<AlertVariant>("info");
  const [banner, setBanner] = useState(false);
  const [action, setAction] = useState(true);

  const code = [
    `<Alert variant="${variant}"${banner ? " banner" : ""}>`,
    `  <${alertIconName(variant)} />`,
    "  <AlertTitle>Deployment complete</AlertTitle>",
    "  <AlertDescription>Readers can see the new version now.</AlertDescription>",
    action ? "  <AlertAction>Dismiss</AlertAction>" : null,
    "</Alert>",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return (
    <PlaygroundPanel
      language="tsx"
      code={code}
      preview={
        <div className="w-full max-w-xl">
          <Alert variant={variant} banner={banner}>
            <AlertIcon variant={variant} />
            <AlertTitle>Deployment complete</AlertTitle>
            <AlertDescription>
              Readers can see the new version now.
            </AlertDescription>
            {action ? <AlertAction>Dismiss</AlertAction> : null}
          </Alert>
        </div>
      }
      controls={[
        {
          type: "select",
          label: "variant",
          value: variant,
          options: variantOptions,
          onChange: (value) => setVariant(value as AlertVariant),
        },
        {
          type: "switch",
          label: "banner",
          checked: banner,
          onChange: setBanner,
        },
        {
          type: "switch",
          label: "action",
          checked: action,
          onChange: setAction,
        },
      ]}
    />
  );
}
