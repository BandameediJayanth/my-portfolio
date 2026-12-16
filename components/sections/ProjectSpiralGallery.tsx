"use client";

import { useState } from "react";
import { ProjectCover } from "./ProjectCover";
import { projects, type ProjectId } from "@/lib/projects";

type ProjectSpiralGalleryProps = {
  selectedProject: ProjectId;
  onSelectProject: (id: ProjectId) => void;
  onMoveProject: (direction: -1 | 1) => void;
};

function getWrappedOffset(index: number, activeIndex: number, length: number) {
  let diff = index - activeIndex;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export function ProjectSpiralGallery({
  selectedProject,
  onSelectProject,
  onMoveProject,
}: ProjectSpiralGalleryProps) {
  const [explodedId, setExplodedId] = useState<ProjectId | null>(null);
  const activeIndex = Math.max(
    0,
    projects.findIndex((project) => project.id === selectedProject),
  );

  const projectNumber = String(activeIndex + 1).padStart(2, "0");
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <div className="relative z-10 flex w-full max-w-7xl flex-col items-center">
      {/* 3D Spiral Stage */}
      <div
        role="region"
        aria-label="Project spiral gallery"
        className="relative flex h-[28rem] w-full items-center justify-center overflow-hidden sm:h-[31rem]"
        style={{ perspective: "1250px" }}
      >
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {projects.map((project, index) => {
            const offset = getWrappedOffset(index, activeIndex, projects.length);
            const isActive = offset === 0;
            const angle = offset * 0.92;
            const translateX = Math.sin(angle) * 260;
            const translateY = offset * 44;
            const translateZ = (Math.cos(angle) - 1) * 240;
            const rotateY = -offset * 24;
            const scale = isActive ? 1 : 0.8;
            const isExploded = isActive && explodedId === project.id;

            return (
              <article
                key={project.id}
                onClick={() => {
                  if (!isActive) {
                    setExplodedId(null);
                    onSelectProject(project.id);
                  }
                }}
                className={`absolute w-[min(86vw,25rem)] border-4 bg-[#0b0d12] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:w-[27rem] ${
                  isActive
                    ? "z-30 cursor-default border-amber-200 shadow-[12px_12px_0px_rgba(217,119,6,0.5)]"
                    : "z-10 cursor-pointer border-white/30 opacity-60 hover:border-amber-200/70 hover:opacity-85"
                }`}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                }}
              >
                {/* Illustration Plate */}
                <div className="relative h-48 overflow-hidden border-b-2 border-white/20 bg-[#0d1117] sm:h-52">
                  <ProjectCover projectId={project.id} exploded={isExploded} />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/75" />
                  <span className="pointer-events-none absolute left-3 top-3 border border-amber-200/60 bg-black/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-100">
                    Vol. {project.chapter}
                  </span>
                  {isActive && (
                    <button
                      type="button"
                      aria-pressed={isExploded}
                      onClick={(event) => {
                        event.stopPropagation();
                        setExplodedId((current) =>
                          current === project.id ? null : project.id,
                        );
                      }}
                      className="absolute right-3 top-3 z-10 border border-white/50 bg-black/80 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:border-amber-200 hover:bg-amber-200 hover:text-black"
                    >
                      {isExploded ? "Collapse" : "Layers"}
                    </button>
                  )}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1 right-3 select-none font-manga text-5xl italic leading-none text-amber-200/25"
                  >
                    {project.chapter}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-manga text-2xl uppercase leading-tight text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    {!isActive && (
                      <span className="font-mono text-[10px] uppercase tracking-widest text-amber-200">
                        Focus ↗
                      </span>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-2 font-sans text-sm leading-relaxed text-gray-300">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-amber-200/50 bg-amber-100/5 px-2 py-0.5 font-sans text-[11px] font-bold uppercase tracking-wide text-amber-100"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {isActive && project.repositoryUrl && (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-xs font-bold uppercase tracking-widest text-amber-200 underline-offset-4 hover:underline"
                      >
                        Source ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Spiral Controls */}
      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          aria-label="Rotate spiral to previous project"
          onClick={() => {
            setExplodedId(null);
            onMoveProject(-1);
          }}
          className="inline-flex items-center gap-2 border-2 border-white/40 bg-black/60 px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-amber-200 hover:bg-amber-200 hover:text-black"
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
          aria-label="Rotate spiral to next project"
          onClick={() => {
            setExplodedId(null);
            onMoveProject(1);
          }}
          className="inline-flex items-center gap-2 border-2 border-amber-200 bg-amber-200 px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider text-black transition-colors hover:border-white hover:bg-white"
        >
          Next
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
