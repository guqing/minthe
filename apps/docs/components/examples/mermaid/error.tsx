import { Mermaid } from "@minthe-ui/ui/mermaid";
import { renderMermaid } from "@minthe-ui/ui/mermaid/render";

const ZoomInIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M10.75 10.75L13.33 13.33M10.75 10.75C11.63 9.88 12.17 8.67 12.17 7.33C12.17 4.66 10 2.5 7.33 2.5C4.66 2.5 2.5 4.66 2.5 7.33C2.5 10 4.66 12.17 7.33 12.17C8.67 12.17 9.88 11.63 10.75 10.75Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M7.33 5.17V9.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
    <path
      d="M9.5 7.33H5.17"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
);

const ZoomOutIcon = () => (
  <svg
    aria-hidden="true"
    fill="none"
    height="16"
    viewBox="0 0 16 16"
    width="16"
  >
    <path
      d="M10.75 10.75L13.33 13.33M10.75 10.75C11.63 9.88 12.17 8.67 12.17 7.33C12.17 4.66 10 2.5 7.33 2.5C4.66 2.5 2.5 4.66 2.5 7.33C2.5 10 4.66 12.17 7.33 12.17C8.67 12.17 9.88 11.63 10.75 10.75Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      d="M9.5 7.33H5.17"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
);

const SOURCE = `flowchart LR
  A[Write docs] --> B[Publish`;

const ErrorExample = async () => {
  const result = await renderMermaid(SOURCE, { id: "mermaid-broken" });
  return (
    <Mermaid.Root className="w-full" error={result.error} svg={result.svg}>
      <Mermaid.Header>
        <Mermaid.Actions>
          <Mermaid.ZoomOut>
            <ZoomOutIcon />
            <Mermaid.Label>Zoom out</Mermaid.Label>
          </Mermaid.ZoomOut>
          <Mermaid.ZoomIn>
            <ZoomInIcon />
            <Mermaid.Label>Zoom in</Mermaid.Label>
          </Mermaid.ZoomIn>
        </Mermaid.Actions>
      </Mermaid.Header>
      <Mermaid.Canvas aria-label="Publish flow" />
      <Mermaid.Error>
        This diagram could not be rendered.
        <Mermaid.ErrorMessage />
      </Mermaid.Error>
    </Mermaid.Root>
  );
};

export default ErrorExample;