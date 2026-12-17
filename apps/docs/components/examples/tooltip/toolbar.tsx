import { Button } from "@minthe/ui/button"
import { Kbd } from "@minthe/ui/kbd"
import {
  Tooltip,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTitle,
  TooltipTrigger,
} from "@minthe/ui/tooltip"

type IconProps = { children: React.ReactNode; className?: string }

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
)

const Copy = () => (
  <Icon>
    <rect height="7.5" rx="2" width="7.5" x="6" y="6" />
    <path d="M10 6V4.5a2 2 0 0 0-2-2H4.5a2 2 0 0 0-2 2V8a2 2 0 0 0 2 2H6" />
  </Icon>
)

const Link = () => (
  <Icon>
    <path d="M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2-2a2.75 2.75 0 0 0-3.9-3.9l-.75.75" />
    <path d="M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2 2a2.75 2.75 0 0 0 3.9 3.9l.75-.75" />
  </Icon>
)

const Pencil = () => (
  <Icon>
    <path d="M2.75 13.25l.6-2.9 7.4-7.4a1.4 1.4 0 0 1 2 0l.9.9a1.4 1.4 0 0 1 0 2l-7.4 7.4Z" />
    <path d="M9.5 4.25l2.25 2.25" />
  </Icon>
)

const ACTIONS = [
  { icon: <Pencil />, key: "E", keys: "Meta+E", label: "Edit page" },
  { icon: <Copy />, key: "D", keys: "Meta+D", label: "Duplicate" },
  { icon: <Link />, key: "L", keys: "Meta+L", label: "Copy link" },
]

const TooltipToolbarExample = () => (
  <TooltipProvider>
    <div className="flex gap-1">
      {ACTIONS.map((action) => (
        <Tooltip disableHoverablePopup key={action.label}>
          <TooltipTrigger
            render={
              <Button
                aria-keyshortcuts={action.keys}
                aria-label={action.label}
                shape="square"
                size="base"
                variant="ghost"
              >
                {action.icon}
              </Button>
            }
          />
          <TooltipPortal>
            <TooltipPositioner>
              <TooltipPopup>
                <TooltipTitle shortcut={<Kbd>{`⌘${action.key}`}</Kbd>}>
                  {action.label}
                </TooltipTitle>
              </TooltipPopup>
            </TooltipPositioner>
          </TooltipPortal>
        </Tooltip>
      ))}
    </div>
  </TooltipProvider>
)

export default TooltipToolbarExample
