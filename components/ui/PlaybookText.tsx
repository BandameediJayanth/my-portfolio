"use client";

import { type ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type MarkerHighlightProps = {
  children: ReactNode;
  className?: string;
  tone?: "amber" | "ink";
};

export function MarkerHighlight({
  children,
  className,
  tone = "amber",
}: MarkerHighlightProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const sweepRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const sweep = sweepRef.current;
      if (!wrapper || !sweep) return;

      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          sweep,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrapper,
              start: "top 88%",
              toggleActions: "play reverse play reverse",
            },
          },
        );
      });

      motion.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(sweep, { scaleX: 1 });
      });

      return () => motion.revert();
    },
    { scope: wrapperRef },
  );

  return (
    <span
      ref={wrapperRef}
      className={cn("relative inline-block px-1 font-bold", className)}
    >
      <span
        ref={sweepRef}
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 bottom-0.5 -z-10 h-[0.42em] origin-left",
          tone === "amber" ? "bg-amber-300/75" : "bg-black/15",
        )}
      />
      {children}
    </span>
  );
}

type OutlineToFillHeadingProps = {
  children: ReactNode;
  className?: string;
  variant?: "light" | "dark";
};

export function OutlineToFillHeading({
  children,
  className,
  variant = "light",
}: OutlineToFillHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const heading = headingRef.current;
      const fill = fillRef.current;
      if (!heading || !fill) return;

      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          fill,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              toggleActions: "play reverse play reverse",
            },
          },
        );
      });

      motion.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(fill, { clipPath: "inset(0 0% 0 0)" });
      });

      return () => motion.revert();
    },
    { scope: headingRef },
  );

  const strokeColor = variant === "dark" ? "#fef3c7" : "#111111";

  return (
    <h2
      ref={headingRef}
      className={cn(
        "relative inline-block font-manga text-5xl uppercase tracking-widest md:text-7xl",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="select-none text-transparent"
        style={{
          WebkitTextStroke: `1.5px ${strokeColor}`,
        }}
      >
        {children}
      </span>
      <span
        ref={fillRef}
        className={cn(
          "absolute inset-0",
          variant === "dark" ? "text-white" : "text-black",
        )}
      >
        {children}
      </span>
    </h2>
  );
}

type ScrollInkTextProps = {
  text: string;
  className?: string;
};

export function ScrollInkText({ text, className }: ScrollInkTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const words = gsap.utils.toArray<HTMLElement>(
        "[data-ink-word]",
        container,
      );
      if (words.length === 0) return;

      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top 85%",
              end: "bottom 55%",
              scrub: 0.35,
            },
          },
        );
      });

      motion.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(words, { opacity: 1 });
      });

      return () => motion.revert();
    },
    { scope: containerRef },
  );

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          data-ink-word=""
          className="inline-block"
        >
          {word}
          {index < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </p>
  );
}
