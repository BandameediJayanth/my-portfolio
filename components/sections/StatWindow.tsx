"use client";

import { useState } from "react";
import { InkReveal } from "../ui/InkReveal";
import { InkBrushArtwork } from "../ui/InkBrushArtwork";

type ProfileEmblemMode = "brush" | "seal";

type PillarRowProps = {
  label: string;
  detail: string;
  accent?: string;
};

function PillarRow({
  label,
  detail,
  accent = "bg-amber-600",
}: PillarRowProps) {
  return (
    <div className="flex flex-col gap-1 border-2 border-black bg-[#faf7f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className={`h-3 w-3 shrink-0 ${accent}`} />
        <span className="font-manga text-lg uppercase tracking-wide">
          {label}
        </span>
      </div>
      <span className="font-sans text-xs font-bold uppercase tracking-wider text-gray-700">
        {detail}
      </span>
    </div>
  );
}

export function StatWindow() {
  const [emblemMode, setEmblemMode] =
    useState<ProfileEmblemMode>("brush");

  const toggleEmblem = () => {
    setEmblemMode((current) => (current === "brush" ? "seal" : "brush"));
  };

  return (
    <section
      id="character-sheet"
      className="flex min-h-screen w-full flex-col items-center justify-center p-4 md:p-12"
    >
      <InkReveal className="w-full max-w-4xl" direction="right">
        <div className="w-full border-4 border-black bg-white shadow-[12px_12px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center justify-between bg-black p-4 text-white">
            <div>
              <p className="mb-1 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                Chapter 02 — Character Profile
              </p>
              <h2 className="font-manga text-3xl uppercase tracking-wider md:text-4xl">
                Bandameedi Jayanth
              </h2>
              <p className="font-sans text-sm uppercase tracking-widest text-gray-300">
                Full-Stack &amp; MLOps Developer
              </p>
            </div>
            <div className="text-right">
              <p className="font-manga text-3xl text-amber-200 md:text-4xl">
                B.Tech CSE
              </p>
              <p className="font-sans text-xs uppercase text-gray-300">
                Class of 2026
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row">
            <div className="flex min-h-[300px] w-full flex-col items-center justify-center gap-4 border-b-4 border-black bg-gray-100 p-6 md:w-1/3 md:border-b-0 md:border-r-4 md:p-8">
              <div
                className="relative h-56 w-full max-w-56 overflow-hidden border-4 border-black bg-white"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-halftone opacity-50"
                />
                <InkBrushArtwork
                  key={emblemMode}
                  variant={emblemMode}
                  className="absolute inset-0 h-full w-full p-5"
                />
                <p className="pointer-events-none absolute left-2 top-2 z-10 border-2 border-black bg-white px-2 py-1 font-manga text-[10px] uppercase tracking-widest">
                  Profile relic
                </p>
              </div>
              <button
                type="button"
                aria-label={`Switch profile emblem. Current emblem: ${emblemMode}`}
                aria-pressed={emblemMode === "seal"}
                onClick={toggleEmblem}
                className="border-2 border-black bg-black px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-amber-300 hover:text-black"
              >
                Change emblem / {emblemMode === "brush" ? "01" : "02"}
              </button>
              <p aria-live="polite" className="sr-only">
                Profile emblem: {emblemMode}
              </p>
            </div>

            <div className="flex w-full flex-col gap-6 p-6 md:w-2/3">
              <div>
                <p className="mb-3 border-b-2 border-gray-200 pb-1 font-sans text-xs uppercase tracking-widest text-gray-600">
                  — Engineering Pillars —
                </p>
                <div className="flex flex-col gap-2.5">
                  <PillarRow
                    label="Full-Stack Systems"
                    detail="React / Next.js / FastAPI"
                    accent="bg-black"
                  />
                  <PillarRow
                    label="ML & MLOps"
                    detail="Scikit-Learn / Docker / CI/CD"
                    accent="bg-amber-600"
                  />
                  <PillarRow
                    label="Interactive Web"
                    detail="GSAP / SVG Ink / WebGL"
                    accent="bg-amber-400"
                  />
                </div>
              </div>

              <div>
                <p className="mb-3 border-b-2 border-gray-200 pb-1 font-sans text-xs uppercase tracking-widest text-gray-500">
                  — Equipment —
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 font-sans text-sm">
                    <span className="text-lg">⚔️</span>
                    <span>
                      <span className="font-bold">Weapon:</span> Python
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-sans text-sm">
                    <span className="text-lg">🛡️</span>
                    <span>
                      <span className="font-bold">Shield:</span> Docker
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-sans text-sm">
                    <span className="text-lg">🧪</span>
                    <span>
                      <span className="font-bold">Potion:</span> FastAPI
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-sans text-sm">
                    <span className="text-lg">📜</span>
                    <span>
                      <span className="font-bold">Scroll:</span> React / Next.js
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-sans text-sm">
                    <span className="text-lg">💎</span>
                    <span>
                      <span className="font-bold">Gem:</span> Three.js / WebGL
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-sans text-sm">
                    <span className="text-lg">🗄️</span>
                    <span>
                      <span className="font-bold">Vault:</span> Supabase /
                      MongoDB
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-3 border-b-2 border-gray-200 pb-1 font-sans text-xs uppercase tracking-widest text-gray-500">
                  — Active Skills —
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Full-Stack Dev",
                    "MLOps",
                    "CI/CD",
                    "REST APIs",
                    "Data Structures",
                    "3D Web",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="cursor-default border-2 border-black px-3 py-1 font-sans text-xs font-bold uppercase transition-colors duration-200 hover:bg-black hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </InkReveal>
    </section>
  );
}
