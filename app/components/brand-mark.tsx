import Link from "next/link";

export function PortalGlyph({ className = "size-10" }: { className?: string }) {
  return (
    <svg
      className={`${className} shrink-0 overflow-visible drop-shadow-[0_0_18px_rgba(139,92,246,0.38)]`}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lucky-portal-frame" x1="10" x2="38" y1="38" y2="8">
          <stop offset="0" stopColor="#8B5CF6" />
          <stop offset="0.48" stopColor="#F7F8FF" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="lucky-portal-path" x1="9" x2="31" y1="39" y2="26">
          <stop offset="0" stopColor="#8B5CF6" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#F5D36B" />
        </linearGradient>
        <radialGradient id="lucky-portal-star" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFF7C8" />
          <stop offset="1" stopColor="#F5D36B" />
        </radialGradient>
      </defs>
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="13"
        fill="rgba(247,248,255,0.035)"
        stroke="rgba(247,248,255,0.08)"
      />
      <path
        d="M13 37V20.5C13 12.8 17.4 8 24 8s11 4.8 11 12.5V37"
        fill="none"
        stroke="url(#lucky-portal-frame)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.2"
      />
      <path
        d="M16 37V21.2C16 15.4 19.2 12.1 24 12.1s8 3.3 8 9.1V37"
        fill="none"
        stroke="#8B5CF6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.9"
        strokeWidth="1.35"
      />
      <path
        d="M8.5 39.4c8.8-6.4 13.5-9.7 22.8-10.2"
        fill="none"
        stroke="url(#lucky-portal-path)"
        strokeLinecap="round"
        strokeWidth="2.15"
      />
      <path
        d="M11.5 35.7c5.8-3.2 11.3-4.9 18-4.9"
        fill="none"
        stroke="#F7F8FF"
        strokeLinecap="round"
        strokeOpacity="0.45"
        strokeWidth="0.95"
      />
      <path
        d="M24 17.2l1.25 4.45L29.7 23l-4.45 1.35L24 28.8l-1.25-4.45L18.3 23l4.45-1.35L24 17.2Z"
        fill="url(#lucky-portal-star)"
      />
    </svg>
  );
}

export function BrandMark() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 text-sm font-semibold text-[#F7F8FF]"
      aria-label="Lucky AI Lab homepage"
    >
      <PortalGlyph className="size-10 transition-transform duration-300 group-hover:scale-[1.04]" />
      <span className="leading-none tracking-[0.01em]">
        <span className="text-[#fffdf2]">Lucky</span>{" "}
        <span className="font-medium text-[#d8d9ff]">AI Lab</span>
      </span>
    </Link>
  );
}
