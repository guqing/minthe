/**
 * Decorative construction drawing for the Minthe twin-leaf mark, on a 24 × 16
 * grid at 16:1 so the leaves match the footprint and height of the reference
 * blueprint footer. It sits below the page grid and is hidden from assistive
 * technology and print.
 */

const LEAF_LEFT_PATH =
  "M164 340 H181 C294 340 382 397 414 480 C430 521 418 577 418 681 H340 C229 681 164 610 151 520 C148 501 148 476 148 455 V357 C148 347 154 340 164 340 Z"
const LEAF_RIGHT_PATH =
  "M414 480 C446 397 534 340 647 340 H671 C681 340 687 347 687 357 V455 C687 476 687 501 684 520 C671 610 606 681 495 681 H418 C418 577 398 521 414 480 Z"
const MARK_TRANSFORM = "translate(422.56 -123.696) scale(0.71243)"

const BOX_LEFT = 528
const BOX_RIGHT = 912
const BOX_TOP = 112
const BOX_BOTTOM = 368

const FOOTER_GRID_VERTICAL = Array.from(
  { length: 45 },
  (_, index) => `M${16 + index * 32} -2V482`
).join("")

const FOOTER_GRID_HORIZONTAL = Array.from(
  { length: 15 },
  (_, index) => `M-2 ${16 + index * 32}H1442`
).join("")

const LEAF_GRID_VERTICAL = Array.from(
  { length: 25 },
  (_, index) => `M${BOX_LEFT + index * 16} ${BOX_TOP}V${BOX_BOTTOM}`
).join("")

const LEAF_GRID_HORIZONTAL = Array.from(
  { length: 17 },
  (_, index) => `M${BOX_LEFT} ${BOX_TOP + index * 16}H${BOX_RIGHT}`
).join("")

export function DocsFooter() {
  return (
    <footer
      aria-hidden="true"
      className="@container/footer relative h-120 overflow-hidden bg-surface-main-surface-0 select-none after:pointer-events-none after:absolute after:inset-0 after:shadow-[inset_0_var(--hairline)_0_var(--stroke-main-base)] max-md:h-97.5 print:hidden [--fp-brand-label:var(--brand-11)] [--fp-circle:color-mix(in_srgb,var(--gray-10)_68%,var(--gray-11))] [--fp-connector:var(--gray-8)] [--fp-dash:color-mix(in_srgb,var(--gray-2),var(--gray-3))] [--fp-key-fill:var(--gray-1)] [--fp-key-icon:color-mix(in_srgb,var(--gray-10)_68%,var(--gray-11))] [--fp-key-stroke:var(--gray-7)] [--fp-label:var(--gray-9)] [--fp-measure:var(--gray-9)] [--fp-plus:var(--gray-12)] dark:[--fp-circle:var(--gray-10)] dark:[--fp-connector:var(--gray-7)] dark:[--fp-key-fill:var(--gray-2)] dark:[--fp-key-icon:color-mix(in_srgb,var(--gray-9),var(--gray-10))] dark:[--fp-key-stroke:var(--gray-6)] dark:[--fp-label:color-mix(in_srgb,var(--gray-9),var(--gray-10))] dark:[--fp-measure:var(--gray-8)]"
      dir="ltr"
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 hidden size-full -translate-x-[calc(var(--hairline)/2)] min-[1022px]:block"
        fill="none"
      >
        <defs>
          <pattern
            height="32"
            id="minthe-footer-grid"
            patternUnits="userSpaceOnUse"
            width="32"
          >
            <path
              d="M0 0H32M0 0V32"
              stroke="var(--fp-dash)"
              strokeDasharray="4 4"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect fill="url(#minthe-footer-grid)" height="480" width="100%" />
        <line
          stroke="var(--gray-5)"
          strokeWidth="0.5"
          x1="0"
          x2="100%"
          y1={BOX_TOP}
          y2={BOX_TOP}
        />
        <line
          stroke="var(--gray-5)"
          strokeWidth="0.5"
          x1="0"
          x2="100%"
          y1={BOX_BOTTOM}
          y2={BOX_BOTTOM}
        />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute start-[calc(50%-41rem)] top-0 h-120 w-360 -translate-x-[calc(var(--hairline)/2)] bg-surface-main-surface-0 max-md:start-[calc(50%-33.3125rem)] max-md:h-97.5 max-md:w-292.5 min-[1022px]:max-[1324px]:start-[calc(50%-41rem+8rem)]"
        fill="none"
        viewBox="0 0 1440 480"
      >
        <defs>
          <clipPath id="minthe-leaf-box">
            <rect
              height={BOX_BOTTOM - BOX_TOP}
              width={BOX_RIGHT - BOX_LEFT}
              x={BOX_LEFT}
              y={BOX_TOP}
            />
          </clipPath>
        </defs>
        <g stroke="var(--fp-dash)" strokeDasharray="4 4" strokeWidth="0.5">
          <path d={FOOTER_GRID_VERTICAL} />
          <path d={FOOTER_GRID_HORIZONTAL} />
        </g>
        <g stroke="var(--fp-dash)" strokeDasharray="2 3" strokeWidth="0.5">
          <path d={LEAF_GRID_VERTICAL} />
          <path d={LEAF_GRID_HORIZONTAL} />
        </g>
        <path
          d={`M${BOX_LEFT} 0V480M${BOX_RIGHT} 0V480M0 ${BOX_TOP}H1440M0 ${BOX_BOTTOM}H1440`}
          stroke="var(--gray-5)"
          strokeWidth="0.5"
        />
        <path
          d="M720 92V388M508 240H932"
          stroke="var(--fp-connector)"
          strokeDasharray="2 4"
          strokeWidth="0.5"
        />

        {/* 45° construction guides, circles and seam anchor */}
        <g
          clipPath="url(#minthe-leaf-box)"
          opacity="0.55"
          stroke="var(--fp-connector)"
          strokeDasharray="6 7"
          strokeWidth="0.75"
        >
          <path d="M518.4 368L774.4 112M704 396.8L912 188.8M553.6 112L873.6 432M720 112L912 304" />
        </g>
        <circle
          cx="644"
          cy="294.64"
          r="102"
          stroke="var(--fp-circle)"
          strokeDasharray="4 3"
          strokeWidth="0.75"
        />
        <circle
          cx="802.64"
          cy="247.68"
          r="109.36"
          stroke="var(--fp-circle)"
          strokeDasharray="4 3"
          strokeWidth="0.75"
        />
        <path
          d="M711.12 218.24H723.92M717.52 212.04V224.44"
          stroke="var(--fp-plus)"
          strokeWidth="0.75"
        />

        {/* Minthe twin-leaf mark */}
        <g transform={MARK_TRANSFORM}>
          <path d={LEAF_LEFT_PATH} fill="var(--gray-4)" />
          <path d={LEAF_RIGHT_PATH} fill="var(--gray-3)" />
          <path
            d="M414 480 C402 530 420 594 418 681"
            opacity="0.65"
            stroke="var(--gray-6)"
            strokeWidth="2.4"
          />
        </g>

        {/* Radius callouts */}
        <path
          d="M904.8 119.2L945.6 89.6H976"
          stroke="var(--fp-measure)"
          strokeWidth="0.75"
        />
        <circle cx="904.8" cy="119.2" fill="var(--fp-measure)" r="2" />
        <text
          fill="var(--fp-label)"
          fontFamily="var(--font-paper-mono)"
          fontSize="13"
          x="986"
          y="93.6"
        >
          r 12px
        </text>
        <line
          stroke="var(--brand-8)"
          x1="717.52"
          x2="911.6"
          y1="218.24"
          y2="218.24"
        />
        <path
          d="M717.52 213.24V223.24"
          stroke="var(--brand-8)"
          strokeWidth="1"
        />
        <circle cx="911.6" cy="218.24" fill="var(--brand-8)" r="2.25" />
        <text
          fill="var(--fp-brand-label)"
          fontFamily="var(--font-paper-mono)"
          fontSize="13"
          x="920"
          y="222.24"
        >
          r 8.6px
        </text>

        {/* 24 × 16 grid dimensions */}
        <g stroke="var(--fp-measure)" strokeWidth="0.75">
          <path d={`M513 ${BOX_TOP}H${BOX_LEFT}M513 ${BOX_BOTTOM}H${BOX_LEFT}`} opacity="0.5" />
          <path
            d={`M${BOX_LEFT + 1} ${BOX_BOTTOM + 1}V392M${BOX_RIGHT - 1} ${BOX_BOTTOM + 1}V392`}
            opacity="0.5"
          />
          <line x1="512" x2="512" y1={BOX_TOP + 1} y2={BOX_BOTTOM - 1} />
          <line x1="529" x2="911" y1="392" y2="392" />
        </g>
        <path
          d={`M512 ${BOX_TOP}l-3.5 7h7zM512 ${BOX_BOTTOM}l-3.5 -7h7zM528 392l7 -3.5v7zM912 392l-7 -3.5v7z`}
          fill="var(--fp-measure)"
        />
        <text
          fill="var(--fp-label)"
          fontFamily="var(--font-paper-mono)"
          fontSize="13"
          textAnchor="end"
          x="500"
          y="245"
        >
          16px
        </text>
        <text
          fill="var(--fp-label)"
          fontFamily="var(--font-paper-mono)"
          fontSize="13"
          textAnchor="middle"
          x="720"
          y="416"
        >
          24px
        </text>

        {/* Legend keys */}
        <g className="@max-[34rem]/footer:hidden">
          <rect
            fill="var(--fp-key-fill)"
            height="24"
            rx="6"
            stroke="var(--fp-key-stroke)"
            strokeWidth="0.75"
            width="24"
            x="324"
            y="276"
          />
          <path
            d="M330 294L342 282"
            stroke="var(--fp-key-icon)"
            strokeLinecap="round"
            strokeWidth="1.25"
          />
          <text
            fill="var(--fp-label)"
            fontFamily="var(--font-paper-mono)"
            fontSize="13"
            x="358"
            y="292.5"
          >
            45° cuts
          </text>
          <rect
            fill="var(--fp-key-fill)"
            height="24"
            rx="6"
            stroke="var(--fp-key-stroke)"
            strokeWidth="0.75"
            width="24"
            x="324"
            y="316"
          />
          <path
            d="M329 334L340 323M332 337L343 326"
            stroke="var(--fp-key-icon)"
            strokeLinecap="round"
            strokeWidth="1.25"
          />
          <text
            fill="var(--fp-label)"
            fontFamily="var(--font-paper-mono)"
            fontSize="13"
            x="358"
            y="332.5"
          >
            1.7px gap
          </text>
        </g>

        {/* Spec notes */}
        <g className="@max-[82.75rem]/footer:hidden">
          <text
            fill="var(--fp-brand-label)"
            fontFamily="var(--font-paper-mono)"
            fontSize="13"
            x="1168"
            y="128"
          >
            Minthe leaf
          </text>
          <text
            fill="var(--fp-label)"
            fontFamily="var(--font-paper-mono)"
            fontSize="13"
            x="1168"
            y="148"
          >
            Grid 24 × 16
          </text>
          <text
            fill="var(--fp-label)"
            fontFamily="var(--font-paper-mono)"
            fontSize="13"
            x="1168"
            y="168"
          >
            Scale 16:1
          </text>
        </g>
      </svg>
    </footer>
  )
}
