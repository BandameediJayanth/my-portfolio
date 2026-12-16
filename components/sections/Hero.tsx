"use client";

import { InkReveal } from "../ui/InkReveal";
import { HeroBeforeAfter3D } from "../three/HeroBeforeAfter3D";

export function Hero() {
  return (
    <section
      id="cover"
      className="relative isolate flex min-h-[100svh] w-full flex-col-reverse items-center justify-between gap-10 overflow-hidden border-b-8 border-white/20 bg-night-ink p-5 text-white md:flex-row md:gap-8 md:p-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-ink-sparks opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50"
      />

      <InkReveal
        className="relative z-10 w-full md:w-[48%]"
        direction="left"
        trigger="load"
        delay={0.12}
      >
        <div className="flex w-full flex-col items-start">
          <p className="mb-5 border-2 border-amber-200/70 bg-black/60 px-3 py-1 font-sans text-xs font-bold uppercase tracking-[0.2em] text-amber-100">
            Volume 01 / The Developer Arc
          </p>
          <h1 className="font-manga text-[15vw] uppercase leading-[0.82] tracking-tighter text-white md:text-[8vw]">
            Jayanth
            <span className="ml-0 mt-3 block text-[10vw] tracking-wide text-amber-100 md:ml-12 md:text-[5.5vw]">
              Bandameedi
            </span>
          </h1>

          <div className="mt-8 border-l-8 border-amber-300 bg-black/45 py-3 pl-5 pr-4 backdrop-blur-sm md:pl-6">
            <p className="font-sans text-2xl font-bold uppercase tracking-widest text-white md:text-4xl">
              Software Developer
            </p>
            <p className="mt-4 max-w-md font-sans text-lg font-medium text-gray-200">
              Bridging hardcore logic with creative frontend architecture.
              Specializing in Full-Stack, MLOps, and Interactive WebGL.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center whitespace-nowrap border-2 border-amber-200 bg-amber-200 px-6 py-3 font-sans font-bold uppercase tracking-wide text-black transition-colors hover:bg-white hover:border-white"
              >
                Explore projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center whitespace-nowrap border-2 border-white/70 px-6 py-3 font-sans font-bold uppercase tracking-wide text-white transition-colors hover:border-amber-200 hover:bg-amber-200 hover:text-black"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </InkReveal>

      <InkReveal
        className="relative z-10 h-[42svh] max-h-[34rem] min-h-[19rem] w-full md:h-[70vh] md:min-h-[32rem] md:w-[48%]"
        direction="right"
        trigger="load"
        delay={0.28}
      >
        <div className="absolute inset-0 isolate overflow-hidden border-4 border-white/40 bg-[#0d1117] shadow-[12px_12px_0px_rgba(180,83,9,0.5)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-halftone opacity-10"
          />
          <div className="pointer-events-none absolute left-4 top-4 z-10 border-2 border-white/50 bg-black/75 px-3 py-2 font-manga text-sm uppercase tracking-widest text-white">
            Chapter 00 / The Spark
          </div>
          <div className="pointer-events-none absolute right-4 top-4 z-10 font-manga text-sm tracking-widest text-amber-200">
            001
          </div>

          <HeroBeforeAfter3D />

          <div className="pointer-events-none absolute right-4 top-12 z-10 hidden border-l-4 border-amber-300 bg-black/75 py-1 pl-3 font-sans text-[11px] font-bold uppercase tracking-widest text-gray-100 sm:block">
            Drag divider to compare
          </div>
        </div>
      </InkReveal>
    </section>
  );
}