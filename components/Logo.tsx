interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Text-based wordmark with a simple forward-motion icon:
 * a suitcase handle bar cut by a swift diagonal path.
 */
export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  const ink = variant === "light" ? "#ffffff" : "#0b1f3a";

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="6" y="12" width="20" height="15" rx="3" stroke={ink} strokeWidth="2.2" />
        <path d="M12 12V9a4 4 0 0 1 8 0v3" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M3 19L11 19"
          stroke="#FFC928"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M20 22L29 15"
          stroke="#FFC928"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span
        className="font-display font-bold tracking-tight text-[1.3rem] leading-none"
        style={{ color: ink }}
      >
        Swift<span className="text-yellow-500">Haul</span>
      </span>
    </span>
  );
}
