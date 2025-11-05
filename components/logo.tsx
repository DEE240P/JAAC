"use client"

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="JAACS Barbershop Logo"
    >
      {/* Outer hexagon frame */}
      <path
        d="M60 10 L95 30 L95 70 L60 90 L25 70 L25 30 Z"
        stroke="#D4AF37"
        strokeWidth="2.5"
        fill="none"
        className="animate-pulse"
        style={{ animationDuration: "3s" }}
      />

      {/* Inner geometric pattern */}
      <path d="M60 25 L80 37.5 L80 62.5 L60 75 L40 62.5 L40 37.5 Z" fill="#D4AF37" opacity="0.15" />

      {/* Scissors blades forming a "J" shape */}
      <g transform="translate(45, 35)">
        {/* Left blade */}
        <path d="M5 5 L15 25 L12 25 L2 5 Z" fill="#D4AF37" />
        {/* Right blade */}
        <path d="M20 5 L10 25 L13 25 L23 5 Z" fill="#D4AF37" />
        {/* Pivot point */}
        <circle cx="12.5" cy="15" r="2.5" fill="#FFFFFF" />
      </g>

      {/* Letter "J" integrated with design */}
      <path
        d="M65 45 L65 65 Q65 72 58 72 Q51 72 51 65"
        stroke="#FFFFFF"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Accent lines */}
      <line x1="35" y1="50" x2="45" y2="50" stroke="#D4AF37" strokeWidth="2" opacity="0.6" />
      <line x1="75" y1="50" x2="85" y2="50" stroke="#D4AF37" strokeWidth="2" opacity="0.6" />

      {/* Bottom text */}
      <text x="60" y="102" textAnchor="middle" fill="#D4AF37" fontSize="10" fontWeight="700" letterSpacing="2">
        JAACS
      </text>
    </svg>
  )
}
