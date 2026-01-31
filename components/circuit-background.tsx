"use client"

export function CircuitBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-[0.03]">
      <svg
        className="absolute h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="circuit-pattern"
            x="0"
            y="0"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            {/* Horizontal lines */}
            <path
              d="M0 20 H40 M60 20 H100"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M0 50 H30 M70 50 H100"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M0 80 H50 M80 80 H100"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            {/* Vertical lines */}
            <path
              d="M20 0 V30 M20 70 V100"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M50 0 V40 M50 60 V100"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M80 0 V20 M80 50 V100"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            {/* Connection nodes */}
            <circle cx="20" cy="20" r="3" fill="currentColor" />
            <circle cx="50" cy="50" r="3" fill="currentColor" />
            <circle cx="80" cy="80" r="3" fill="currentColor" />
            <circle cx="40" cy="20" r="2" fill="currentColor" />
            <circle cx="60" cy="20" r="2" fill="currentColor" />
            <circle cx="30" cy="50" r="2" fill="currentColor" />
            <circle cx="70" cy="50" r="2" fill="currentColor" />
            <circle cx="50" cy="80" r="2" fill="currentColor" />
            <circle cx="80" cy="50" r="2" fill="currentColor" />
            <circle cx="20" cy="70" r="2" fill="currentColor" />
            {/* IC chip representations */}
            <rect
              x="42"
              y="42"
              width="16"
              height="16"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#circuit-pattern)"
          className="text-primary"
        />
      </svg>
    </div>
  )
}
