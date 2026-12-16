"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrushNibSvg } from "./BrushNibSvg";

gsap.registerPlugin(ScrollTrigger);

// Sweeping calligraphic path that weaves across the page canvas between chapters
const PAGE_RIBBON_PATH =
  "M 520 12 C 740 70, 860 120, 480 185 C 140 245, 110 315, 510 365 C 860 410, 840 485, 490 545 C 150 605, 180 685, 520 740 C 830 790, 790 865, 500 930 C 320 970, 440 990, 500 1000";

const CHAPTER_NODES: [number, number][] = [
  [520, 18],
  [480, 185],
  [510, 365],
  [490, 545],
  [520, 740],
  [500, 930],
];

export function InkBrushSpine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const underlayPathRef = useRef<SVGPathElement>(null);
  const brushRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const path = pathRef.current;
      const underlayPath = underlayPathRef.current;
      const brush = brushRef.current;
      if (!container || !path || !underlayPath || !brush) return;

      const mainElement = container.parentElement;
      if (!mainElement) return;

      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const totalLength = path.getTotalLength();

        gsap.set([path, underlayPath], {
          strokeDasharray: 1,
          strokeDashoffset: 1,
        });
        gsap.set(brush, { autoAlpha: 1 });

        const updateBrushPosition = (progress: number) => {
          const clamped = Math.max(0, Math.min(1, progress));
          const distance = clamped * totalLength;
          const point = path.getPointAtLength(distance);
          const nextPoint = path.getPointAtLength(
            Math.min(totalLength, distance + 4),
          );
          const angle =
            (Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * 180) /
            Math.PI;

          brush.style.left = `${(point.x / 1000) * 100}%`;
          brush.style.top = `${(point.y / 1000) * 100}%`;
          brush.style.transform = `translate(-50%, -85%) rotate(${angle - 90}deg)`;
        };

        updateBrushPosition(0);

        gsap.to([path, underlayPath], {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: mainElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35,
            onUpdate: (self) => updateBrushPosition(self.progress),
          },
        });
      });

      motion.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([path, underlayPath], {
          strokeDasharray: 1,
          strokeDashoffset: 0,
        });
        gsap.set(brush, { autoAlpha: 0 });
      });

      return () => motion.revert();
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      <svg
        className="h-full w-full overflow-visible"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        {/* Faint sketch guide across the page */}
        <path
          d={PAGE_RIBBON_PATH}
          fill="none"
          stroke="#a68d62"
          strokeOpacity="0.12"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />

        {/* Dark ink contour */}
        <path
          ref={underlayPathRef}
          d={PAGE_RIBBON_PATH}
          fill="none"
          pathLength={1}
          stroke="#111111"
          strokeLinecap="round"
          strokeWidth="4.5"
          strokeOpacity="0.35"
        />

        {/* Warm amber ink stroke painted across the canvas */}
        <path
          ref={pathRef}
          d={PAGE_RIBBON_PATH}
          fill="none"
          pathLength={1}
          stroke="#d97706"
          strokeLinecap="round"
          strokeWidth="2.2"
          strokeOpacity="0.7"
        />

        {CHAPTER_NODES.map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="4.5"
            fill="#111111"
            stroke="#fde68a"
            strokeWidth="1.5"
            opacity="0.7"
          />
        ))}
      </svg>

      {/* 2D Calligraphy Brush Nib weaving across the page as you scroll */}
      <div
        ref={brushRef}
        className="absolute left-1/2 top-0 h-16 w-12 origin-bottom will-change-transform"
        style={{ transform: "translate(-50%, -85%)" }}
      >
        <BrushNibSvg />
      </div>
    </div>
  );
}
