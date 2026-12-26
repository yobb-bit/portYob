import { useId } from "react";

type ProjectLogoProps = {
  slug: string;
  size?: number;
  className?: string;
};

/**
 * Custom vector app logos for StockRelay, ShiftDesk, SWALTS, PILA, Pisoblox, and linkd.design.
 * Uses React's useId() so SVG gradient IDs stay unique when rendered
 * in multiple places on the same page.
 */
export function ProjectLogo({ slug, size = 26, className = "" }: ProjectLogoProps) {
  const uid = useId().replace(/:/g, "");

  if (slug === "stockrelay") {
    const srBgId = `sr-bg-${uid}`;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <linearGradient id={srBgId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3F22B8" />
            <stop offset="100%" stopColor="#141029" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="15" fill={`url(#${srBgId})`} />
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="14"
          stroke="#C6F432"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        {/* Isometric supply crate */}
        <polygon
          points="32,14 48,22.5 32,31 16,22.5"
          fill="#C6F432"
          stroke="#0D0A22"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points="16,22.5 32,31 32,49 16,40.5"
          fill="#22146E"
          stroke="#0D0A22"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon
          points="48,22.5 32,31 32,49 48,40.5"
          fill="#18C8E6"
          stroke="#0D0A22"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Relay lightning bolt */}
        <path
          d="M37 8 L23 31 L31.5 31 L26 54 L44 27 L34.5 27 Z"
          fill="#FFD21F"
          stroke="#0D0A22"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (slug === "shiftdesk") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          fill="#F3ECE0"
          stroke="#16130F"
          strokeWidth="3"
        />
        <g transform="translate(8 8) scale(0.75)">
          <path d="M16 7H56V17H26V22H56V30H16V7Z" fill="#D7552C" />
          <path d="M8 34H48V57H8V47H38V42H8V34Z" fill="#16130F" />
        </g>
      </svg>
    );
  }

  if (slug === "swalts") {
    const swBgId = `sw-bg-${uid}`;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <linearGradient id={swBgId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#165B33" />
            <stop offset="100%" stopColor="#092917" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="15" fill={`url(#${swBgId})`} />
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="13"
          stroke="#FFE103"
          strokeWidth="2.5"
        />
        <text
          x="52"
          y="18"
          textAnchor="end"
          fontFamily="ui-monospace, monospace"
          fontWeight="700"
          fontSize="11"
          fill="#FFE103"
        >
          16
        </text>
        <text
          x="32"
          y="44"
          textAnchor="middle"
          fontFamily="system-ui, sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="-1"
          fill="#FFFFFF"
        >
          SW
        </text>
      </svg>
    );
  }

  if (slug === "pila") {
    const gradId = `pila-bg-${uid}`;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#0D2499" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="15" fill={`url(#${gradId})`} />
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="14"
          stroke="white"
          strokeOpacity="0.2"
          strokeWidth="2"
        />
        {/* Geometric P + stepped queue bars + active turn indicator */}
        <path
          d="M19 17H36C42.075 17 46 20.925 46 26.5C46 32.075 42.075 36 36 36H27V47H19V17ZM27 23.5V29.5H35.2C37.4 29.5 38.8 28.3 38.8 26.5C38.8 24.7 37.4 23.5 35.2 23.5H27Z"
          fill="white"
        />
        <rect x="31" y="40.5" width="7" height="3.2" rx="1.6" fill="white" fillOpacity="0.5" />
        <rect x="31" y="45.2" width="11" height="3.2" rx="1.6" fill="white" fillOpacity="0.88" />
        <circle cx="46.5" cy="46.8" r="2.8" fill="#60A5FA" />
      </svg>
    );
  }

  if (slug === "pisoblox") {
    const bgId = `piso-bg-${uid}`;
    const blockId = `piso-block-${uid}`;
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <linearGradient id={bgId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F1C36" />
            <stop offset="100%" stopColor="#070C18" />
          </linearGradient>
          <linearGradient id={blockId} x1="14" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="15" fill={`url(#${bgId})`} />
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="14"
          stroke="#38BDF8"
          strokeOpacity="0.3"
          strokeWidth="2"
        />
        {/* Tilted Roblox-inspired square fused with Filipino Peso monogram */}
        <rect
          x="15.5"
          y="15.5"
          width="33"
          height="33"
          rx="6"
          transform="rotate(-14 32 32)"
          fill={`url(#${blockId})`}
        />
        <path
          d="M26 22H34.5C38.2 22 40.8 24.4 40.8 27.9C40.8 31.4 38.2 33.8 34.5 33.8H30.8V42H26V22ZM30.8 25.8V30H34C35.4 30 36.2 29.1 36.2 27.9C36.2 26.7 35.4 25.8 34 25.8H30.8Z"
          fill="#070C18"
        />
        <rect x="23" y="26.2" width="19" height="1.8" rx="0.9" fill="white" fillOpacity="0.96" />
        <rect x="23" y="29.4" width="19" height="1.8" rx="0.9" fill="white" fillOpacity="0.96" />
      </svg>
    );
  }

  // Default: linkd.design
  const linkBgId = `linkd-bg-${uid}`;
  const strokeId = `linkd-stroke-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={linkBgId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E0E3B" />
          <stop offset="100%" stopColor="#0B0616" />
        </linearGradient>
        <linearGradient id={strokeId} x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E879F9" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill={`url(#${linkBgId})`} />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="14"
        stroke="#C084FC"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      {/* Interlocking diagonal chain link rings + creator sparkle */}
      <rect
        x="23.5"
        y="15"
        width="14"
        height="24"
        rx="7"
        transform="rotate(42 30.5 27)"
        stroke={`url(#${strokeId})`}
        strokeWidth="4.5"
      />
      <rect
        x="26.5"
        y="25"
        width="14"
        height="24"
        rx="7"
        transform="rotate(42 33.5 37)"
        stroke="white"
        strokeWidth="4.5"
      />
      <circle cx="47" cy="17" r="2.4" fill="#F0ABFC" />
    </svg>
  );
}
