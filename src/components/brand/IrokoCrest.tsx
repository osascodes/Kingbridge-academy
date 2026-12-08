import React from "react";

interface IrokoCrestProps {
  className?: string;
  showScroll?: boolean;
  tone?: "navy" | "gold" | "light";
}

/**
 * Original vector heraldic crest for Kingsbridge Academy (KA).
 * Combines a double-rimmed shield, guiding star, stylized Kingsbridge canopy & trunk,
 * and an open scholarly book resting above a heritage motto scroll.
 */
export function IrokoCrest({
  className = "h-12 w-12",
  showScroll = false,
  tone = "navy",
}: IrokoCrestProps) {
  const shieldFill = tone === "light" ? "#101D3A" : tone === "gold" ? "#101D3A" : "#101D3A";
  const outerStroke = tone === "navy" ? "#C6A15B" : "#D8B979";
  const innerStroke = "#E7D3A3";
  const goldAccent = "#C6A15B";
  const goldBright = "#E2C686";

  return (
    <svg
      viewBox={showScroll ? "0 0 120 144" : "0 0 120 124"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kingsbridge Academy Crest"
      role="img"
    >
      {/* Outer Shield Body */}
      <path
        d="M16 14C16 11.7909 17.7909 10 20 10H100C102.209 10 104 11.7909 104 14V58C104 86.5 84.5 106.8 60 116C35.5 106.8 16 86.5 16 58V14Z"
        fill={shieldFill}
        stroke={outerStroke}
        strokeWidth="3.2"
      />
      {/* Inner Hairline Shield */}
      <path
        d="M22.5 18.5C22.5 17.3954 23.3954 16.5 24.5 16.5H95.5C96.6046 16.5 97.5 17.3954 97.5 18.5V57.5C97.5 82.2 80.8 100 60 108.4C39.2 100 22.5 82.2 22.5 57.5V18.5Z"
        stroke={innerStroke}
        strokeWidth="1"
        strokeOpacity="0.65"
      />

      {/* Guiding Four-Point Star at Apex */}
      <path
        d="M60 22L62.3 27.7L68 30L62.3 32.3L60 38L57.7 32.3L52 30L57.7 27.7L60 22Z"
        fill={goldBright}
      />

      {/* Stylized Kingsbridge Canopy Arcs */}
      <path
        d="M36 53C36 42.5 46.7 36 60 36C73.3 36 84 42.5 84 53C84 59.2 78.6 63 72 63H48C41.4 63 36 59.2 36 53Z"
        fill={goldAccent}
        fillOpacity="0.18"
        stroke={goldBright}
        strokeWidth="1.8"
      />
      {/* Inner Canopy Crown */}
      <path
        d="M44 52C44 45.8 51.2 41.5 60 41.5C68.8 41.5 76 45.8 76 52"
        stroke={goldBright}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Kingsbridge Trunk & Roots */}
      <path
        d="M60 47V73M60 55L52 49M60 55L68 49M54 73H66"
        stroke={goldBright}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Open Scholarly Book at Base of Shield */}
      <path
        d="M38 78.5C45 75.8 53.5 76.2 60 80C66.5 76.2 75 75.8 82 78.5V92.5C75 90.2 66.5 90.6 60 94.2C53.5 90.6 45 90.2 38 92.5V78.5Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
        stroke={goldAccent}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M60 80V94" stroke={goldAccent} strokeWidth="1.3" />
      <path
        d="M43 83H54M43 87H54M66 83H77M66 87H77"
        stroke="#101D3A"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {showScroll && (
        <g>
          <path
            d="M10 118C30 126 90 126 110 118L105 133C86 140 34 140 15 133L10 118Z"
            fill={goldAccent}
            stroke="#091226"
            strokeWidth="1.2"
          />
          <text
            x="60"
            y="130"
            textAnchor="middle"
            fill="#091226"
            fontSize="5.4"
            fontWeight="700"
            letterSpacing="0.8"
            fontFamily="Georgia, serif"
          >
            RADIX · EXCELLENTIA
          </text>
        </g>
      )}
    </svg>
  );
}

interface BrandLockupProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function BrandLockup({ variant = "dark", compact = false }: BrandLockupProps) {
  const titleColor = variant === "light" ? "text-white" : "text-[#101D3A]";
  const subColor = variant === "light" ? "text-[#D8B979]" : "text-[#9E7D3E]";

  return (
    <span className="inline-flex items-center gap-3">
      <IrokoCrest
        className={compact ? "h-10 w-10 shrink-0" : "h-12 w-12 shrink-0"}
        tone={variant === "light" ? "light" : "navy"}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg sm:text-xl font-semibold tracking-wide ${titleColor}`}
        >
          Kingsbridge Academy
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] ${subColor}`}
        >
          School · Lagos
        </span>
      </span>
    </span>
  );
}

