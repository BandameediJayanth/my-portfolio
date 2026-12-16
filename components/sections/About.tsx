"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InkReveal } from "../ui/InkReveal";
import { MangaPanel } from "../ui/MangaPanel";
import {
  MarkerHighlight,
  OutlineToFillHeading,
  ScrollInkText,
} from "../ui/PlaybookText";

gsap.registerPlugin(ScrollTrigger);

type CountUpStatProps = {
  value: number;
  decimals?: number;
  suffix?: string;
  accessibleValue: string;
};

function CountUpStat({
  value,
  decimals = 0,
  suffix = "",
  accessibleValue,
}: CountUpStatProps) {
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = counter.current;
      if (!element) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const progress = { value: 0 };

        gsap.to(progress, {
          value,
          duration: 1.5,
          ease: "power2.out",
          onUpdate: () => {
            element.textContent = `${progress.value.toFixed(decimals)}${suffix}`;
          },
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => motion.revert();
    },
    { scope: counter },
  );

  return (
    <>
      <span className="sr-only">{accessibleValue}</span>
      <span ref={counter} aria-hidden="true">
        {value.toFixed(decimals)}
        {suffix}
      </span>
    </>
  );
}

export function About() {
  return (
    <section
      id="origin"
      className="flex min-h-screen w-full flex-col items-center justify-center p-4 md:p-12"
    >
      <InkReveal className="mb-16 text-center" direction="left">
        <p className="mb-3 inline-block border-2 border-black bg-white px-3 py-1 font-sans text-xs font-bold uppercase tracking-[0.2em]">
          Chapter 01 — The Beginning
        </p>
        <div>
          <OutlineToFillHeading>The Beginning</OutlineToFillHeading>
        </div>
      </InkReveal>

      <div className="grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-5">
        <InkReveal className="md:col-span-3" direction="left">
          <MangaPanel className="relative flex min-h-[400px] flex-col justify-center p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-6 select-none font-manga text-8xl leading-none text-amber-500/20"
            >
              &ldquo;
            </span>
            <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Narration / Backstory
            </p>
            <ScrollInkText
              text="A B.Tech Computer Science student at Sreyas Institute of Engineering & Technology, driven by the belief that great software is equal parts logic and art."
              className="font-sans text-xl leading-relaxed md:text-2xl"
            />
            <p className="mt-6 font-sans text-xl leading-relaxed md:text-2xl">
              I started with <MarkerHighlight>Python</MarkerHighlight> and fell
              in love with building systems — from{" "}
              <MarkerHighlight>automated ML pipelines</MarkerHighlight> to
              real-time gaming platforms. Now I&apos;m pushing into the
              creative frontier:{" "}
              <MarkerHighlight>
                WebGL, shaders, and interactive 3D experiences.
              </MarkerHighlight>
            </p>
          </MangaPanel>
        </InkReveal>

        <div className="flex flex-col gap-6 md:col-span-2">
          <InkReveal direction="right" delay={0.1}>
            <MangaPanel className="flex h-[190px] flex-col items-center justify-center bg-black p-6 text-white">
              <p className="font-manga text-6xl">
                <CountUpStat value={9.34} decimals={2} accessibleValue="9.34" />
              </p>
              <p className="mt-2 font-sans text-sm uppercase tracking-widest text-gray-400">
                CGPA
              </p>
            </MangaPanel>
          </InkReveal>

          <InkReveal direction="right" delay={0.18}>
            <MangaPanel className="flex h-[190px] flex-col items-center justify-center p-6">
              <p className="font-manga text-6xl">
                <CountUpStat
                  value={3}
                  suffix="+"
                  accessibleValue="3 or more"
                />
              </p>
              <p className="mt-2 font-sans text-sm uppercase tracking-widest text-gray-500">
                Production Projects
              </p>
            </MangaPanel>
          </InkReveal>
        </div>

        <InkReveal className="md:col-span-5" direction="left" delay={0.1}>
          <MangaPanel className="flex min-h-[120px] flex-col items-center justify-between gap-6 bg-gray-200 p-8 md:flex-row">
            <p className="font-manga text-2xl uppercase tracking-widest">
              Battle Records
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="https://codeforces.com/profile/jayanth"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b-4 border-black pb-1 font-sans text-lg font-bold transition-all duration-300 hover:bg-black hover:px-3 hover:text-white"
              >
                Codeforces
              </a>
              <a
                href="https://www.codechef.com/users/jay_2k5"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b-4 border-black pb-1 font-sans text-lg font-bold transition-all duration-300 hover:bg-black hover:px-3 hover:text-white"
              >
                CodeChef
              </a>
              <a
                href="https://leetcode.com/jayanth_2k5"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b-4 border-black pb-1 font-sans text-lg font-bold transition-all duration-300 hover:bg-black hover:px-3 hover:text-white"
              >
                LeetCode
              </a>
            </div>
          </MangaPanel>
        </InkReveal>
      </div>
    </section>
  );
}
