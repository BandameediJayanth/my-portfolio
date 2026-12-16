"use client";

import { type ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { BrushNibSvg } from "./BrushNibSvg";

gsap.registerPlugin(ScrollTrigger);

type InkRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right";
  trigger?: "load" | "scroll";
};

const brushEdge: [number, number][] = [
  [0, 0],
  [100, 0],
  [94, 4],
  [99, 9],
  [91, 15],
  [98, 22],
  [94, 29],
  [100, 36],
  [92, 44],
  [99, 52],
  [94, 60],
  [100, 68],
  [90, 77],
  [98, 85],
  [92, 93],
  [100, 100],
  [0, 100],
];

function polygon(points: [number, number][]) {
  return `polygon(${points.map(([x, y]) => `${x}% ${y}%`).join(", ")})`;
}

function getClipPath(direction: "left" | "right", revealed: boolean) {
  const points = brushEdge.map(([x, y], index) => {
    const isOuterCorner = index === 0 || index === brushEdge.length - 1;

    if (!revealed) {
      return [direction === "left" ? 0 : 100, y] as [number, number];
    }

    if (direction === "left") {
      return [isOuterCorner ? 0 : x + 12, y] as [number, number];
    }

    return [isOuterCorner ? 100 : 88 - x, y] as [number, number];
  });

  return polygon(points);
}

export function InkReveal({
  children,
  className,
  delay = 0,
  direction = "left",
  trigger = "scroll",
}: InkRevealProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const brush = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapperEl = wrapper.current;
      const contentEl = content.current;
      const brushEl = brush.current;
      if (!wrapperEl || !contentEl || !brushEl) return;

      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const startX = direction === "left" ? "0%" : "100%";
        const endX = direction === "left" ? "100%" : "0%";
        const tilt = direction === "left" ? -18 : 18;

        const timeline = gsap.timeline({
          delay,
          ...(trigger === "scroll"
            ? {
                scrollTrigger: {
                  trigger: wrapperEl,
                  start: "top 88%",
                  toggleActions: "play reverse play reverse",
                },
              }
            : {}),
        });

        timeline
          .set(brushEl, {
            left: startX,
            top: "50%",
            autoAlpha: 0,
            rotation: tilt,
            scale: 0.9,
          })
          .to(
            brushEl,
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.16,
              ease: "power2.out",
            },
            0,
          )
          .fromTo(
            contentEl,
            { clipPath: getClipPath(direction, false) },
            {
              clipPath: getClipPath(direction, true),
              duration: 1.05,
              ease: "power2.inOut",
            },
            0.05,
          )
          .to(
            brushEl,
            {
              left: endX,
              keyframes: [
                { top: "32%", duration: 0.35, ease: "sine.inOut" },
                { top: "68%", duration: 0.35, ease: "sine.inOut" },
                { top: "48%", duration: 0.35, ease: "sine.inOut" },
              ],
              duration: 1.05,
              ease: "power2.inOut",
            },
            0.05,
          )
          .to(
            brushEl,
            {
              autoAlpha: 0,
              scale: 0.85,
              duration: 0.22,
              ease: "power2.in",
            },
            ">-0.14",
          );
      });

      motion.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(contentEl, { clipPath: "none" });
        gsap.set(brushEl, { autoAlpha: 0 });
      });

      return () => motion.revert();
    },
    { scope: wrapper },
  );

  return (
    <div ref={wrapper} className={cn("relative block", className)}>
      <div ref={content} className="h-full w-full">
        {children}
      </div>

      {/* 2D Calligraphy Brush that paints across the element's reveal edge */}
      <div
        ref={brush}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 z-30 h-16 w-12 -translate-x-1/2 -translate-y-1/2 opacity-0 will-change-transform"
      >
        <BrushNibSvg />
      </div>
    </div>
  );
}
