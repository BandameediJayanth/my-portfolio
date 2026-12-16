"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const volumeMark = Array.from("END OF VOL. 01");
const stretchHeights = [1.35, 1.8, 1.5, 2, 1.62];

export function StretchingVolumeMark() {
  const container = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = container.current;
      if (!element) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const letters = gsap.utils.toArray<HTMLElement>(
          "[data-stretch-letter]",
          element,
        );

        gsap.fromTo(
          letters,
          { scaleY: 0.7, transformOrigin: "center top" },
          {
            scaleY: (index) => stretchHeights[index % stretchHeights.length],
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.035,
            scrollTrigger: {
              trigger: element,
              start: "top 92%",
              once: true,
            },
          },
        );
      });

      return () => motion.revert();
    },
    { scope: container },
  );

  return (
    <span className="font-manga text-sm uppercase tracking-[0.35em] text-gray-300 md:text-base">
      <span className="sr-only">End of Volume 01</span>
      <span
        ref={container}
        aria-hidden="true"
        className="inline-flex items-baseline"
      >
        {volumeMark.map((letter, index) => (
          <span
            key={`${letter}-${index}`}
            {...(letter === " " ? {} : { "data-stretch-letter": "" })}
            className={letter === " " ? "w-[0.35em]" : "inline-block"}
          >
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
      </span>
    </span>
  );
}
