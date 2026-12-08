import React from "react";

interface CurvedDividerProps {
  variant?: "gentle-arc" | "asymmetric-wave" | "champagne-crest";
  fillColor?: string;
  bgColor?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Architectural SVG section transition used selectively between major bands.
 * Avoids sharp horizontal cuts while maintaining restrained editorial poise.
 */
export function CurvedDivider({
  variant = "asymmetric-wave",
  fillColor = "#F5F6F8",
  bgColor = "transparent",
  flip = false,
  className = "",
}: CurvedDividerProps) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-none select-none pointer-events-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
      style={{ backgroundColor: bgColor }}
      aria-hidden="true"
    >
      {variant === "gentle-arc" && (
        <svg
          viewBox="0 0 1440 88"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14 lg:h-20"
        >
          <path
            d="M0,78 C460,4 980,4 1440,78 L1440,88 L0,88 Z"
            fill={fillColor}
          />
        </svg>
      )}

      {variant === "asymmetric-wave" && (
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 lg:h-24"
        >
          <path
            d="M0,26 C420,94 980,-6 1440,56 L1440,96 L0,96 Z"
            fill={fillColor}
          />
        </svg>
      )}

      {variant === "champagne-crest" && (
        <svg
          viewBox="0 0 1440 104"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 lg:h-24"
        >
          <path
            d="M0,32 C390,98 1020,-4 1440,58 L1440,104 L0,104 Z"
            fill={fillColor}
          />
          <path
            d="M0,24 C390,90 1020,-12 1440,50"
            fill="none"
            stroke="#C6A15B"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
        </svg>
      )}
    </div>
  );
}

