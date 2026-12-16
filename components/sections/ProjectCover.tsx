import type { ProjectId } from "@/lib/projects";

type ProjectCoverProps = {
  projectId: ProjectId;
  exploded?: boolean;
};

const coverClassName = "absolute inset-0 h-full w-full";
const layerTransition =
  "transition-transform duration-500 ease-out motion-reduce:transition-none";

export function ProjectCover({ projectId, exploded = false }: ProjectCoverProps) {
  if (projectId === "dualmind") {
    return (
      <svg
        aria-hidden="true"
        className={coverClassName}
        viewBox="0 0 640 440"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="640" height="440" fill="#111418" />
        {/* Layer 1: Telemetry wave / background */}
        <g
          className={layerTransition}
          style={{
            transform: exploded ? "translate(-14px, 16px)" : "translate(0, 0)",
          }}
        >
          <path
            className="ink-draw-path"
            d="M105 335c69-38 118-2 181-34 53-27 90-18 134 2 38 17 72 8 116-18"
            fill="none"
            pathLength={1}
            stroke="#a68d62"
            strokeLinecap="round"
            strokeWidth="4"
            opacity=".9"
          />
          <circle cx="142" cy="145" r="3" fill="#e9e5db" opacity=".7" />
          <circle cx="490" cy="294" r="3" fill="#a68d62" opacity=".8" />
        </g>

        {/* Layer 2: Dual cognition cores */}
        <g
          className={layerTransition}
          style={{
            transform: exploded ? "translate(0px, -10px)" : "translate(0, 0)",
          }}
        >
          <path
            className="ink-draw-path"
            d="M281 203c-18-43-65-65-104-42-37 22-43 69-17 100 19 23 51 31 76 18 21-11 30-34 51-45 19-10 35 0 50 12"
            fill="none"
            pathLength={1}
            stroke="#e9e5db"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="7"
          />
          <path
            className="ink-draw-path ink-draw-path--late"
            d="M358 203c18-43 65-65 104-42 37 22 43 69 17 100-19 23-51 31-76 18-21-11-30-34-51-45-19-10-35 0-50 12"
            fill="none"
            pathLength={1}
            stroke="#e9e5db"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="7"
          />
        </g>

        {/* Layer 3: Bridge & nodes */}
        <g
          className={layerTransition}
          style={{
            transform: exploded ? "translate(14px, -18px)" : "translate(0, 0)",
          }}
        >
          <path
            d="M277 222c18-13 39-13 57 0m-48 26c15-10 31-10 45 0"
            fill="none"
            stroke="#a68d62"
            strokeLinecap="round"
            strokeWidth="4"
          />
          <circle cx="207" cy="213" r="7" fill="#a68d62" />
          <circle cx="432" cy="213" r="7" fill="#a68d62" />
          <circle cx="320" cy="235" r="5" fill="#e9e5db" />
        </g>
      </svg>
    );
  }

  if (projectId === "mlops") {
    return (
      <svg
        aria-hidden="true"
        className={coverClassName}
        viewBox="0 0 640 440"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="640" height="440" fill="#111418" />
        {/* Layer 1: Drift baseline */}
        <g
          className={layerTransition}
          style={{
            transform: exploded ? "translate(-14px, 16px)" : "translate(0, 0)",
          }}
        >
          <path
            d="M80 329c72 14 124-17 190-4 52 10 101 29 159 3 48-21 82-13 127 1"
            fill="none"
            stroke="#e9e5db"
            strokeLinecap="round"
            strokeWidth="3"
            opacity=".45"
          />
        </g>

        {/* Layer 2: Pipeline flow */}
        <g
          className={layerTransition}
          style={{
            transform: exploded ? "translate(0px, -10px)" : "translate(0, 0)",
          }}
        >
          <path
            className="ink-draw-path"
            d="M91 219c56-1 67-68 126-66 54 2 60 94 117 94 59 0 65-88 123-88 38 0 57 29 91 28"
            fill="none"
            pathLength={1}
            stroke="#a68d62"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="5"
          />
          <path
            className="ink-draw-path ink-draw-path--late"
            d="M124 185c13-23 42-25 57-4 14 19 8 49-13 58-21 9-45-6-47-28m158-88c28-16 60 2 60 33 0 26-24 44-48 35-22-9-27-36-14-53m121 132c18-23 53-19 65 7 11 23-3 49-27 53-25 4-44-19-38-42"
            fill="none"
            pathLength={1}
            stroke="#e9e5db"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="5"
          />
        </g>

        {/* Layer 3: Stage markers */}
        <g
          className={layerTransition}
          style={{
            transform: exploded ? "translate(14px, -18px)" : "translate(0, 0)",
          }}
        >
          <path
            d="M129 206h21m160-91v28m174 107 17 17m-18-17-17 17"
            fill="none"
            stroke="#e9e5db"
            strokeLinecap="round"
            strokeWidth="4"
            opacity=".8"
          />
          <circle cx="240" cy="153" r="5" fill="#a68d62" />
          <circle cx="457" cy="186" r="5" fill="#a68d62" />
          <circle cx="356" cy="257" r="5" fill="#e9e5db" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={coverClassName}
      viewBox="0 0 640 440"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="640" height="440" fill="#111418" />
      {/* Layer 1: Telemetry arcs */}
      <g
        className={layerTransition}
        style={{
          transform: exploded ? "translate(-14px, 16px)" : "translate(0, 0)",
        }}
      >
        <path
          d="M119 337c56-40 105-31 152-7m99 5c54-36 104-34 156-2"
          fill="none"
          stroke="#e9e5db"
          strokeLinecap="round"
          strokeWidth="3"
          opacity=".55"
        />
        <path
          d="M478 113c44 14 71 50 74 94m-431 91c-28-28-40-60-33-97"
          fill="none"
          stroke="#a68d62"
          strokeLinecap="round"
          strokeWidth="3"
          opacity=".7"
        />
      </g>

      {/* Layer 2: Controller silhouette */}
      <g
        className={layerTransition}
        style={{
          transform: exploded ? "translate(0px, -10px)" : "translate(0, 0)",
        }}
      >
        <path
          className="ink-draw-path"
          d="M191 202c8-54 42-82 93-83l83 1c49 1 81 31 91 82l18 91c5 25-12 44-37 40l-47-7-35-43h-68l-36 43-46 7c-25 4-43-15-38-40Z"
          fill="none"
          pathLength={1}
          stroke="#e9e5db"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="7"
        />
      </g>

      {/* Layer 3: Controls & signals */}
      <g
        className={layerTransition}
        style={{
          transform: exploded ? "translate(14px, -18px)" : "translate(0, 0)",
        }}
      >
        <path
          className="ink-draw-path ink-draw-path--late"
          d="M249 217v48m-24-24h48"
          fill="none"
          pathLength={1}
          stroke="#a68d62"
          strokeLinecap="round"
          strokeWidth="8"
        />
        <circle cx="400" cy="218" r="9" fill="#a68d62" />
        <circle cx="433" cy="244" r="7" fill="#e9e5db" />
        <circle cx="398" cy="272" r="6" fill="#e9e5db" />
        <circle cx="367" cy="245" r="7" fill="#a68d62" />
      </g>
    </svg>
  );
}
