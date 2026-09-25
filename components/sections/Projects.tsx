"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MangaPanel } from "../ui/MangaPanel";

export function Projects() {
  const container = useRef<HTMLElement>(null);

      useGSAP(() => {
    gsap.from(".projects-title", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
      }
    });

    gsap.from(".project-panel", {
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
      }
    });
  }, { scope: container });

  return (
    <section ref={container} className="w-full min-h-screen p-4 md:p-12 flex flex-col items-center">
      
      {/* Section Title */}
            <h2 className="projects-title font-manga text-5xl md:text-7xl mb-12 uppercase tracking-widest text-center">
        The Artifacts
      </h2>

      {/* The Manga Grid for Projects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl w-full">
        
        {/* PROJECT 1: DualMind (Spans 2 columns) */}
                {/* PROJECT 1 */}
        <MangaPanel className="project-panel md:col-span-2 p-8 flex flex-col justify-between h-112.5 bg-black text-white">
          <div>
            <p className="font-sans text-gray-400 font-bold tracking-widest mb-2">CHAPTER 01</p>
            <h3 className="font-manga text-5xl md:text-6xl uppercase leading-none">DualMind</h3>
            <p className="font-sans text-xl mt-4 font-light text-gray-300">
              A full-stack cognitive gaming suite with ML-driven telemetry analytics.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="border-2 border-white px-3 py-1 font-sans text-sm font-bold uppercase">React</span>
            <span className="border-2 border-white px-3 py-1 font-sans text-sm font-bold uppercase">FastAPI</span>
            <span className="border-2 border-white px-3 py-1 font-sans text-sm font-bold uppercase">Scikit-Learn</span>
          </div>
        </MangaPanel>

        {/* PROJECT 2: MLOps */}
                {/* PROJECT 2 */}
        <MangaPanel className="project-panel p-8 flex flex-col justify-between h-112.5">
          <div>
            <p className="font-sans text-gray-500 font-bold tracking-widest mb-2">CHAPTER 02</p>
            <h3 className="font-manga text-4xl uppercase leading-none">Self-Adaptive MLOps</h3>
            <p className="font-sans text-lg mt-4 font-medium text-gray-800">
              Automated ML lifecycle management with real-time data drift detection.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="border-2 border-black bg-black text-white px-3 py-1 font-sans text-sm font-bold uppercase">Docker</span>
            <span className="border-2 border-black bg-black text-white px-3 py-1 font-sans text-sm font-bold uppercase">CI/CD</span>
          </div>
        </MangaPanel>

        {/* PROJECT 3: Gaming Assistant (Spans all 3 columns) */}
                {/* PROJECT 3 */}
        <MangaPanel className="project-panel md:col-span-3 p-8 flex flex-col md:flex-row justify-between items-start md:items-end h-auto min-h-75 bg-gray-200">
          <div className="max-w-2xl">
            <p className="font-sans text-gray-600 font-bold tracking-widest mb-2">CHAPTER 03</p>
            <h3 className="font-manga text-5xl md:text-6xl uppercase leading-none">Gaming Assistant</h3>
            <p className="font-sans text-xl mt-4 font-medium text-gray-800">
              Highly scalable MERN analytics platform processing real-time gameplay data for strategy insights.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0">
            <span className="border-2 border-black px-3 py-1 font-sans text-sm font-bold uppercase">MERN Stack</span>
            <span className="border-2 border-black px-3 py-1 font-sans text-sm font-bold uppercase">Analytics</span>
          </div>
        </MangaPanel>

      </div>
    </section>
  );
}