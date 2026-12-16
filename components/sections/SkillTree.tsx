"use client";

import { useState } from "react";
import { InkReveal } from "../ui/InkReveal";
import { MangaPanel } from "../ui/MangaPanel";
import { OutlineToFillHeading } from "../ui/PlaybookText";

const skillPaths = [
  {
    id: "logic",
    title: "The Logic",
    description: "Problem solving, data structures, and machine learning.",
    skills: ["Python", "C / C++", "Data Structures", "Machine Learning"],
  },
  {
    id: "architecture",
    title: "The Architecture",
    description: "Backend services, infrastructure, and delivery.",
    skills: ["FastAPI", "Node.js", "Docker & CI/CD", "Supabase"],
  },
  {
    id: "interface",
    title: "The Interface",
    description: "Web applications and interactive visual experiences.",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Three.js / WebGL"],
  },
] as const;

type SkillPath = (typeof skillPaths)[number];

export function SkillTree() {
  const [activePath, setActivePath] = useState<SkillPath>(skillPaths[0]);

  return (
    <section
      id="skills"
      className="flex min-h-screen w-full flex-col items-center justify-center px-5 py-20 md:px-12"
    >
      <InkReveal className="mb-12 w-full max-w-6xl" direction="left">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 inline-block border-2 border-black bg-white px-3 py-1 font-sans text-xs font-bold uppercase tracking-[0.2em]">
              Chapter 03 — The Craft
            </p>
            <div>
              <OutlineToFillHeading>Skill Atlas</OutlineToFillHeading>
            </div>
          </div>
          <p className="max-w-sm font-sans text-base font-medium text-gray-700 md:text-right">
            Choose a path to reveal the tools behind the work.
          </p>
        </div>
      </InkReveal>

      <div className="flex w-full max-w-6xl flex-col items-center">
        <InkReveal className="relative z-10" direction="right">
          <div className="border-4 border-black bg-black px-8 py-4 font-manga text-3xl uppercase text-white shadow-[8px_8px_0px_#d97706] md:text-4xl">
            Core Protocol
          </div>
        </InkReveal>

        <div aria-hidden="true" className="h-10 w-1 bg-black" />
        <div
          aria-hidden="true"
          className="hidden w-full border-t-4 border-black md:block"
        />

        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3 md:gap-8">
          {skillPaths.map((path, index) => {
            const isSelected = activePath.id === path.id;

            return (
              <InkReveal
                key={path.id}
                className="flex flex-col items-center"
                direction={index === 1 ? "right" : "left"}
                delay={index * 0.08}
              >
                <div
                  aria-hidden="true"
                  className="h-8 w-1 bg-black"
                />
                <MangaPanel className="w-full">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-controls="skill-path-details"
                    onClick={() => setActivePath(path)}
                    className={`flex min-h-44 w-full flex-col items-start justify-between p-5 text-left transition-colors duration-200 ${
                      isSelected
                        ? "bg-black text-white"
                        : "bg-white text-black hover:bg-gray-100"
                    }`}
                  >
                    <span
                      className={`font-sans text-xs font-bold uppercase tracking-[0.2em] ${
                        isSelected ? "text-amber-300" : "text-gray-500"
                      }`}
                    >
                      Path 0{index + 1}
                    </span>
                    <span className="font-manga text-2xl uppercase md:text-3xl">
                      {path.title}
                    </span>
                    <span
                      className={`font-sans text-sm leading-relaxed ${
                        isSelected ? "text-gray-200" : "text-gray-600"
                      }`}
                    >
                      {path.description}
                    </span>
                  </button>
                </MangaPanel>
              </InkReveal>
            );
          })}
        </div>

        <InkReveal className="mt-8 w-full" direction="right" delay={0.12}>
          <MangaPanel className="bg-white p-6 md:p-8">
            <div
              id="skill-path-details"
              aria-live="polite"
              aria-atomic="true"
              className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                  Selected Path
                </p>
                <h3 className="font-manga text-3xl uppercase">
                  {activePath.title}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {activePath.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border-2 border-black bg-gray-100 px-3 py-2 font-sans text-sm font-bold"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </MangaPanel>
        </InkReveal>
      </div>
    </section>
  );
}
