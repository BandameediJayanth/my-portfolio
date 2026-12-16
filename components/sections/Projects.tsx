"use client";

import {
  useRef,
  useState,
  type MouseEvent,
  type TouchEvent,
} from "react";
import { MangaPanel } from "../ui/MangaPanel";
import { InkReveal } from "../ui/InkReveal";
import { ProjectCut } from "../ui/ProjectCut";
import { OutlineToFillHeading } from "../ui/PlaybookText";
import { ProjectCover } from "./ProjectCover";
import { ProjectSpiralGallery } from "./ProjectSpiralGallery";
import { projects, type ProjectId } from "@/lib/projects";

export function Projects() {
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [selectedProject, setSelectedProject] =
    useState<ProjectId>("dualmind");
  const [viewMode, setViewMode] = useState<"spiral" | "carousel">("spiral");
  const [cutCount, setCutCount] = useState(0);
  const [isExploded, setIsExploded] = useState(false);
  const activeProject =
    projects.find((project) => project.id === selectedProject) ?? projects[0];
  const activeProjectIndex = projects.findIndex(
    (project) => project.id === activeProject.id,
  );

  const selectProject = (projectId: ProjectId) => {
    if (projectId !== selectedProject) {
      setCutCount((current) => current + 1);
      setIsExploded(false);
    }
    setSelectedProject(projectId);
  };

  const moveProject = (direction: -1 | 1) => {
    const nextIndex =
      (activeProjectIndex + direction + projects.length) % projects.length;
    const nextProject = projects[nextIndex];

    if (nextProject) selectProject(nextProject.id);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches.item(0);
    touchStart.current =
      event.touches.length === 1 && touch
        ? { x: touch.clientX, y: touch.clientY }
        : null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches.item(0);
    touchStart.current = null;

    if (!start || !touch) return;

    const distanceX = touch.clientX - start.x;
    const distanceY = touch.clientY - start.y;
    if (Math.abs(distanceX) < 48 || Math.abs(distanceX) <= Math.abs(distanceY)) {
      return;
    }

    moveProject(distanceX < 0 ? 1 : -1);
  };

  const handleCardPointerMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${event.clientY - rect.top}px`,
    );
  };

  const projectNumber = String(activeProjectIndex + 1).padStart(2, "0");
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <section
      id="projects"
      className="relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-night-ink px-5 py-10 text-white md:px-12 md:py-12 lg:min-h-[100svh] lg:py-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-ink-sparks opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/35"
      />
      <InkReveal
        className="relative z-10 mb-6 flex w-full max-w-7xl flex-col items-start justify-between gap-5 md:mb-8 md:flex-row md:items-end"
        direction="right"
      >
        <div>
          <p className="mb-3 inline-block border-2 border-amber-200/60 bg-black/60 px-3 py-1 font-sans text-xs font-bold uppercase tracking-[0.2em] text-amber-100">
            Chapter 04 — The Works
          </p>
          <OutlineToFillHeading variant="dark">
            The Works
          </OutlineToFillHeading>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <p className="max-w-sm font-sans text-base font-medium text-gray-300 md:text-right">
            Explore the project volumes in 3D spiral space or classic reader view.
          </p>
          <div
            role="group"
            aria-label="Project view mode"
            className="inline-flex border-2 border-amber-200/60 bg-black/70 p-1"
          >
            <button
              type="button"
              aria-pressed={viewMode === "spiral"}
              onClick={() => setViewMode("spiral")}
              className={`px-3 py-1.5 font-sans text-xs font-bold uppercase tracking-wider transition-colors ${
                viewMode === "spiral"
                  ? "bg-amber-200 text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Spiral Gallery
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "carousel"}
              onClick={() => setViewMode("carousel")}
              className={`px-3 py-1.5 font-sans text-xs font-bold uppercase tracking-wider transition-colors ${
                viewMode === "carousel"
                  ? "bg-amber-200 text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Volume Reader
            </button>
          </div>
        </div>
      </InkReveal>

      {viewMode === "spiral" ? (
        <ProjectSpiralGallery
          selectedProject={selectedProject}
          onSelectProject={selectProject}
          onMoveProject={moveProject}
        />
      ) : (
        <div
          role="region"
          aria-label="Project showcase"
          aria-roledescription="carousel"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStart.current = null;
          }}
          className="relative z-10 grid w-full max-w-7xl grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]"
        >
        <div className="flex min-w-0 flex-col">
          <MangaPanel className="group relative border-white/30 bg-black/60 shadow-[8px_8px_0px_rgba(0,0,0,0.6)]">
            <div
              id="project-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`Project ${activeProjectIndex + 1} of ${projects.length}: ${activeProject.title}`}
              onMouseMove={handleCardPointerMove}
              className="relative p-5 md:p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(300px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(251, 191, 36, 0.13), transparent 70%)",
                }}
              />
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="font-sans text-xs font-bold tracking-[0.2em] text-amber-200">
                  CHAPTER {activeProject.chapter}
                </p>
                <p className="font-sans text-xs font-bold uppercase tracking-widest text-gray-400">
                  Project {projectNumber}
                </p>
              </div>
              <h3 className="font-manga text-3xl uppercase leading-tight md:text-4xl">
                {activeProject.title}
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-gray-200 md:text-lg">
                {activeProject.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="border border-amber-200/70 bg-amber-100/5 px-3 py-1 font-sans text-xs font-bold uppercase tracking-wide text-amber-100"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
            {activeProject.repositoryUrl && (
              <a
                href={activeProject.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${activeProject.title} source on GitHub`}
                className="flex items-center justify-between border-t border-white/20 px-5 py-3 font-sans text-xs font-bold uppercase tracking-widest text-gray-300 transition-colors hover:bg-amber-200 hover:text-black"
              >
                View source
                <span aria-hidden="true" className="text-base">
                  ↗
                </span>
              </a>
            )}
          </MangaPanel>

          <div
            aria-label="Project carousel controls"
            className="mt-4 flex items-center justify-between gap-3"
          >
            <button
              type="button"
              aria-label="Show previous project"
              aria-controls="project-slide"
              onClick={() => moveProject(-1)}
              className="inline-flex items-center gap-2 border-2 border-white/40 bg-black/60 px-3 py-2 font-sans text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-amber-200 hover:bg-amber-200 hover:text-black focus-visible:outline-offset-4 sm:px-4"
            >
              <span aria-hidden="true">←</span>
              Previous
            </button>
            <p
              aria-live="polite"
              aria-atomic="true"
              className="font-manga text-lg tabular-nums tracking-widest text-amber-100"
            >
              {projectNumber} / {projectCount}
            </p>
            <button
              type="button"
              aria-label="Show next project"
              aria-controls="project-slide"
              onClick={() => moveProject(1)}
              className="inline-flex items-center gap-2 border-2 border-amber-200 bg-amber-200 px-3 py-2 font-sans text-xs font-bold uppercase tracking-wider text-black transition-colors hover:border-white hover:bg-white focus-visible:outline-offset-4 sm:px-4"
            >
              Next
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="mt-2 text-center font-sans text-xs text-gray-400 lg:hidden">
            Swipe left or right to explore projects.
          </p>
        </div>

        <InkReveal className="min-w-0" direction="right">
          <aside>
            <div className="relative h-[20rem] overflow-hidden border-4 border-white/40 bg-[#0b0d12] shadow-[12px_12px_0px_rgba(180,83,9,0.42)] sm:h-[24rem] lg:h-[min(54vh,27rem)]">
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
              >
                <ProjectCover
                  key={activeProject.id}
                  projectId={activeProject.id}
                  exploded={isExploded}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-[#0b0d12]/30 to-[#0b0d12]/70" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-halftone opacity-[0.08]"
              />
              {cutCount > 0 && (
                <ProjectCut
                  key={cutCount}
                  direction={cutCount % 2 === 1 ? "left" : "right"}
                />
              )}

              <div className="pointer-events-none absolute left-4 top-4 z-10 border-2 border-amber-200/60 bg-black/75 px-3 py-2 font-manga text-sm uppercase tracking-widest text-amber-100">
                Ink plate / {activeProject.chapter}
              </div>
              <button
                type="button"
                aria-pressed={isExploded}
                onClick={() => setIsExploded((current) => !current)}
                className="absolute right-4 top-4 z-10 border-2 border-white/50 bg-black/80 px-3 py-1.5 font-sans text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:border-amber-200 hover:bg-amber-200 hover:text-black focus-visible:outline-offset-4"
              >
                {isExploded ? "Collapse layers" : "Inspect layers"}
              </button>
              <p className="pointer-events-none absolute bottom-4 left-4 z-10 max-w-[75%] border-l-4 border-amber-300 bg-black/75 py-1 pl-3 font-sans text-xs font-bold uppercase tracking-wider text-white">
                {activeProject.title}
              </p>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-4 z-10 select-none font-manga text-6xl italic leading-none text-amber-200/20"
              >
                {activeProject.chapter}
              </span>
              <p aria-live="polite" className="sr-only">
                Selected project: {activeProject.title}
              </p>
            </div>
            <p className="mt-3 border-l-4 border-amber-300 pl-4 font-sans text-sm font-medium leading-relaxed text-gray-300">
              A distinct ink illustration introduces each project volume.
            </p>
          </aside>
        </InkReveal>
        </div>
      )}
    </section>
  );
}
