"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FloatingArtifact } from "../three/FloatingArtifact";

export function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    // This creates a staggered "slide up" reveal for any element with the 'hero-text' class
    gsap.from(".hero-text", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2, // 0.2 seconds between each line appearing
      ease: "power4.out",
      delay: 0.2, // Wait a split second after the page loads
    });
  }, { scope: container });

  return (
    // h-screen makes this section take up exactly 100% of your monitor height
    <section ref={container} className="relative w-full h-screen flex flex-col-reverse md:flex-row items-center justify-between p-4 md:p-12 overflow-hidden border-b-8 border-black">
      
      {/* LEFT SIDE: The Typography */}
      <div className="z-10 flex flex-col items-start w-full md:w-1/2">
        <h1 className="hero-text font-manga text-[15vw] md:text-[8vw] leading-none uppercase tracking-tighter">
          Jayanth
        </h1>
        <h1 className="hero-text font-manga text-[10vw] md:text-[6vw] leading-none uppercase tracking-widest text-gray-800 ml-0 md:ml-12">
          Bandameedi
        </h1>
        
        <div className="hero-text mt-8 border-l-8 border-black pl-6">
          <p className="font-sans text-2xl md:text-4xl font-bold uppercase tracking-widest">
            Software Developer
          </p>
          <p className="font-sans text-lg text-gray-700 mt-4 max-w-md font-medium">
            Bridging hardcore logic with creative frontend architecture. Specializing in Full-Stack, MLOps, and Interactive WebGL.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE: The 3D World */}
      <div className="hero-text relative w-full md:w-1/2 h-[50vh] md:h-full z-0 cursor-pointer">
        {/* We reuse the artifact we built earlier! */}
        <FloatingArtifact />
      </div>

    </section>
  );
}