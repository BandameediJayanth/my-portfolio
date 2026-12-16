"use client";

import { useEffect, useState } from "react";

const chapters = [
  { id: "cover", label: "00 — Prologue: The Cover" },
  { id: "origin", label: "01 — The Beginning" },
  { id: "character-sheet", label: "02 — Character Profile" },
  { id: "skills", label: "03 — The Craft" },
  { id: "projects", label: "04 — The Works" },
  { id: "contact", label: "05 — Epilogue" },
];

export function ChapterNav() {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);

  useEffect(() => {
    const visibleChapters = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleChapters.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleChapters.delete(entry.target.id);
          }
        });

        const [visibleChapter] = Array.from(visibleChapters.entries()).sort(
          ([, firstRatio], [, secondRatio]) => secondRatio - firstRatio,
        );

        if (visibleChapter) setActiveChapter(visibleChapter[0]);
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );

    chapters.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapter navigation"
      className="fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 flex-row gap-0.5 border-2 border-white/30 bg-black/85 p-1 shadow-[4px_4px_0px_rgba(0,0,0,0.7)] backdrop-blur-md xl:bottom-auto xl:left-auto xl:right-5 xl:top-1/2 xl:-translate-x-0 xl:-translate-y-1/2 xl:flex-col xl:gap-2 xl:border-black xl:bg-white xl:p-2 xl:shadow-[5px_5px_0px_#111]"
    >
      {chapters.map((chapter, index) => {
        const isActive = activeChapter === chapter.id;

        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            aria-label={chapter.label}
            aria-current={isActive ? "location" : undefined}
            className="group relative flex h-8 w-8 items-center justify-center border border-white/30 bg-black/40 font-manga text-xs text-white transition-colors hover:bg-amber-200 hover:text-black focus-visible:bg-amber-200 focus-visible:text-black sm:h-9 sm:w-9 xl:h-10 xl:w-10 xl:border-2 xl:border-black xl:bg-white xl:text-sm xl:text-black xl:hover:bg-black xl:hover:text-white xl:focus-visible:bg-black xl:focus-visible:text-white"
          >
            <span aria-hidden="true" className="tabular-nums">
              {String(index).padStart(2, "0")}
            </span>
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap border-2 border-black bg-white px-3 py-2 font-sans text-xs font-bold uppercase tracking-widest text-black opacity-0 shadow-[3px_3px_0px_#111] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 xl:block">
              {chapter.label}
            </span>
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute -top-1 left-1/2 h-1 w-4 -translate-x-1/2 bg-amber-300 xl:-left-1 xl:top-1/2 xl:h-5 xl:w-1 xl:-translate-x-0 xl:-translate-y-1/2 xl:bg-amber-600"
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}
