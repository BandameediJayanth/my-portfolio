"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MangaPanel } from "../ui/MangaPanel";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".contact-element", {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      }
    });
  }, { scope: container });

  return (
    <section ref={container} className="w-full min-h-screen p-4 md:p-12 flex flex-col items-center justify-center">
      
      <h2 className="contact-element font-manga text-5xl md:text-7xl mb-4 uppercase tracking-widest text-center">
        Final Chapter
      </h2>
      <p className="contact-element font-sans text-xl text-gray-600 mb-16 text-center">
        The story continues — let&apos;s write the next arc together.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
        
        {/* Email Panel */}
        <MangaPanel className="contact-element p-8 bg-black text-white flex flex-col justify-center items-center h-64">
          <p className="font-sans text-gray-400 text-sm uppercase tracking-widest mb-2">Reach Out</p>
          <a 
            href="mailto:bandameedijayanth@gmail.com" 
            className="font-manga text-2xl md:text-3xl uppercase hover:underline underline-offset-8"
          >
            bandameedijayanth
            <br />
            @gmail.com
          </a>
        </MangaPanel>

        {/* Phone Panel */}
        <MangaPanel className="contact-element p-8 flex flex-col justify-center items-center h-64">
          <p className="font-sans text-gray-500 text-sm uppercase tracking-widest mb-2">Signal</p>
          <p className="font-manga text-3xl">+91 8074674046</p>
        </MangaPanel>

        {/* Links Panel (Full Width) */}
        <MangaPanel className="contact-element md:col-span-2 p-8 bg-gray-200 flex flex-col md:flex-row justify-center items-center gap-8 h-auto min-h-37.5">
          <a 
            href="https://github.com/BandameediJayanth" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-manga text-2xl uppercase border-b-4 border-black pb-1 hover:bg-black hover:text-white hover:px-4 transition-all duration-300"
          >
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/bandameedi-jayanth/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-manga text-2xl uppercase border-b-4 border-black pb-1 hover:bg-black hover:text-white hover:px-4 transition-all duration-300"
          >
            LinkedIn
          </a>
          <a 
            href="/resume.pdf" 
            target="_blank"
            className="font-manga text-2xl uppercase border-b-4 border-black pb-1 hover:bg-black hover:text-white hover:px-4 transition-all duration-300"
          >
            Resume
          </a>
        </MangaPanel>

      </div>

      {/* Footer */}
      <div className="contact-element mt-16 text-center">
        <p className="font-manga text-lg text-gray-400 uppercase tracking-[0.5em]">
          End of Vol. 1
        </p>
      </div>

    </section>
  );
}