"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SkillTree() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    // We only animate the whole container fading in to avoid CSS hover conflicts!
    gsap.from(container.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
      }
    });
  }, { scope: container });

  return (
    <section ref={container} className="w-full min-h-[80vh] p-4 md:p-12 flex flex-col items-center justify-center my-12">
      
      <h2 className="font-manga text-5xl md:text-7xl mb-16 uppercase tracking-widest text-center">
        Skill Tree
      </h2>

      <div className="flex flex-col items-center w-full max-w-5xl">
        
        {/* ROOT NODE */}
        <div className="border-4 border-black bg-white px-8 py-4 font-manga text-4xl md:text-5xl uppercase z-10 hover:bg-black hover:text-white transition-colors duration-300">
          Core Protocol
        </div>
        <div className="w-1 h-12 bg-black"></div>

        {/* HORIZONTAL LINE */}
        <div className="w-full border-t-4 border-black"></div>

        {/* 3-COLUMN GRID FOR PERFECT ALIGNMENT */}
        <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-8">
          
          {/* BRANCH 1: The Logic */}
          <div className="flex flex-col items-center">
            {/* The connector drop line */}
            <div className="w-1 h-8 bg-black mb-4"></div>
            <div className="border-4 border-black bg-white px-6 py-2 font-manga text-2xl uppercase mb-6 hover:-translate-y-2 hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
              The Logic
            </div>
            <div className="flex flex-col gap-3 font-sans font-bold text-center text-lg">
              <span>Python</span>
              <span>C / C++</span>
              <span>Data Structures</span>
              <span>Machine Learning</span>
            </div>
          </div>

          {/* BRANCH 2: The Architecture */}
          <div className="flex flex-col items-center">
            <div className="w-1 h-8 bg-black mb-4"></div>
            <div className="border-4 border-black bg-black text-white px-6 py-2 font-manga text-2xl uppercase mb-6 hover:-translate-y-2 hover:shadow-[8px_8px_0px_rgba(200,200,200,1)] transition-all cursor-pointer">
              The Architecture
            </div>
            <div className="flex flex-col gap-3 font-sans font-bold text-center text-lg">
              <span>FastAPI</span>
              <span>Node.js</span>
              <span>Docker & CI/CD</span>
              <span>Supabase</span>
            </div>
          </div>

          {/* BRANCH 3: The Interface */}
          <div className="flex flex-col items-center">
            <div className="w-1 h-8 bg-black mb-4"></div>
            <div className="border-4 border-black bg-white px-6 py-2 font-manga text-2xl uppercase mb-6 hover:-translate-y-2 hover:shadow-[8px_8px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
              The Interface
            </div>
            <div className="flex flex-col gap-3 font-sans font-bold text-center text-lg">
              <span>React.js</span>
              <span>Next.js</span>
              <span>Tailwind CSS</span>
              <span>Three.js / WebGL</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}