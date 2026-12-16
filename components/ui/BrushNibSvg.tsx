export function BrushNibSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 56"
      className={
        className ?? "h-full w-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
      }
    >
      <path
        d="M16 2h8l-1 22h-6L16 2Z"
        fill="#1c1917"
        stroke="#d97706"
        strokeWidth="1.5"
      />
      <rect
        x="14"
        y="23"
        width="12"
        height="6"
        rx="1.5"
        fill="#d97706"
        stroke="#fde68a"
        strokeWidth="1"
      />
      <path
        d="M14 29c-2 8 1 17 6 24 5-7 8-16 6-24H14Z"
        fill="#09090b"
        stroke="#fde68a"
        strokeWidth="1.2"
      />
      <path
        d="M19 32c-1 5 0 11 1 16"
        fill="none"
        stroke="#a68d62"
        strokeLinecap="round"
        strokeWidth="1.5"
        opacity="0.85"
      />
    </svg>
  );
}
