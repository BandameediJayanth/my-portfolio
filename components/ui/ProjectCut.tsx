"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type ProjectCutProps = {
  direction: "left" | "right";
};

function getEdgeClip(direction: "left" | "right") {
  const edge = direction === "left" ? "0%" : "100%";
  return `polygon(${edge} 0%, ${edge} 0%, ${edge} 100%, ${edge} 100%)`;
}

export function ProjectCut({ direction }: ProjectCutProps) {
  const overlay = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = overlay.current;
      if (!element) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const exitEdge = direction === "left" ? "100%" : "0%";

        gsap
          .timeline()
          .to(element, {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 0.22,
            ease: "power3.in",
          })
          .to(element, {
            clipPath: `polygon(${exitEdge} 0%, ${exitEdge} 0%, ${exitEdge} 100%, ${exitEdge} 100%)`,
            duration: 0.38,
            ease: "power3.out",
          });
      });

      return () => motion.revert();
    },
    { scope: overlay },
  );

  return (
    <div
      ref={overlay}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-ink-wash"
      style={{ clipPath: getEdgeClip(direction) }}
    >
      <div className="absolute inset-0 bg-halftone opacity-25" />
      <div className="absolute -right-[8%] top-[-35%] h-[170%] w-[24%] rotate-[18deg] bg-white/15" />
      <div className="absolute -right-[2%] top-[-35%] h-[170%] w-[2%] rotate-[18deg] bg-red-600/80" />
    </div>
  );
}
