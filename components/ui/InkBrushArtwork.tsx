export type InkArtworkVariant = "brush" | "seal";

type InkBrushArtworkProps = {
  variant: InkArtworkVariant;
  className?: string;
};

export function InkBrushArtwork({
  variant,
  className,
}: InkBrushArtworkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 600 600"
      preserveAspectRatio="xMidYMid meet"
    >
      {variant === "brush" ? (
        <>
          <path
            className="ink-draw-path"
            d="M60 448c62-39 115 18 184-18 83-43 169 10 292-55"
            fill="none"
            pathLength={1}
            stroke="#e9e5db"
            strokeLinecap="round"
            strokeWidth="18"
            opacity=".78"
          />
          <path
            className="ink-draw-path"
            d="M73 470c70-24 112 18 176-10 87-37 172 6 267-45"
            fill="none"
            pathLength={1}
            stroke="#a68d62"
            strokeLinecap="round"
            strokeWidth="3"
            opacity=".8"
          />
          <g>
            <path
              d="M190 82c13-10 31-7 40 7l137 207c9 14 5 31-9 40l-17 11c-14 9-31 5-40-9L164 132c-9-14-5-31 9-40Z"
              fill="#292a2b"
              stroke="#a68d62"
              strokeWidth="4"
            />
            <path
              d="M190 101c34 59 81 129 134 206"
              fill="none"
              stroke="#e9e5db"
              strokeLinecap="round"
              strokeWidth="3"
              opacity=".45"
            />
            <path
              d="M210 89c35 60 77 121 118 188"
              fill="none"
              stroke="#777570"
              strokeLinecap="round"
              strokeWidth="2"
              opacity=".7"
            />
            <path
              d="m340 320 43-29 25 38-45 30c-14 9-31 5-39-9l-3-5c-8-13 7-17 19-25Z"
              fill="#a68d62"
              stroke="#e9e5db"
              strokeWidth="3"
            />
            <path
              d="M365 357c16-7 32 2 39 18 8 19-8 54-34 83-20 23-45 43-68 57 8-31 18-61 25-92 6-29 19-55 38-66Z"
              fill="#101112"
              stroke="#e9e5db"
              strokeWidth="4"
            />
            <path
              d="M365 371c-14 36-32 81-59 127m74-113c-13 35-31 67-52 96m64-79c-10 20-20 38-33 55"
              fill="none"
              stroke="#777570"
              strokeLinecap="round"
              strokeWidth="3"
              opacity=".65"
            />
          </g>
          <circle cx="466" cy="177" r="4" fill="#a68d62" />
          <circle cx="489" cy="206" r="2.5" fill="#e9e5db" />
          <circle cx="130" cy="352" r="3" fill="#a68d62" />
          <circle cx="109" cy="373" r="1.8" fill="#e9e5db" />
        </>
      ) : (
        <>
          <path
            className="ink-draw-path"
            d="M300 96c105-5 191 76 200 179 9 111-75 207-187 218-108 10-205-66-211-174-7-104 78-210 198-223Z"
            fill="none"
            pathLength={1}
            stroke="#a68d62"
            strokeLinecap="round"
            strokeWidth="24"
            opacity=".86"
          />
          <path
            className="ink-draw-path"
            d="M237 233c41-24 89-25 127-1m-127 55c42-22 87-23 129-2m-120 58c34-20 70-22 105-7"
            fill="none"
            pathLength={1}
            stroke="#e9e5db"
            strokeLinecap="round"
            strokeWidth="13"
          />
          <path
            d="M176 422c48 37 112 54 175 43"
            fill="none"
            stroke="#e9e5db"
            strokeLinecap="round"
            strokeWidth="3"
            opacity=".55"
          />
          <circle cx="422" cy="159" r="4" fill="#e9e5db" />
          <circle cx="172" cy="328" r="3" fill="#a68d62" />
          <circle cx="400" cy="426" r="2.5" fill="#a68d62" />
        </>
      )}
    </svg>
  );
}
