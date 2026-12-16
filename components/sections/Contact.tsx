"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InkReveal } from "../ui/InkReveal";
import { MangaPanel } from "../ui/MangaPanel";
import { OutlineToFillHeading } from "../ui/PlaybookText";
import { StretchingVolumeMark } from "../ui/StretchingVolumeMark";

gsap.registerPlugin(ScrollTrigger);

type ContactArtworkKind = "github" | "linkedin" | "resume";

function ContactArtwork({ kind }: { kind: ContactArtworkKind }) {
  const className =
    "h-full w-full grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:scale-105 group-focus-visible:grayscale-0 group-focus-visible:opacity-100";

  if (kind === "github") {
    return (
      <svg
        aria-hidden="true"
        className={className}
        viewBox="0 0 360 150"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="360" height="150" fill="#111111" />
        <path d="M0 118 92 52h63L62 150H0Z" fill="#dc2626" />
        <path d="m233 0-51 64h38L270 0Z" fill="#7f1d1d" />
        <rect
          x="22"
          y="19"
          width="316"
          height="112"
          fill="none"
          stroke="#f3f4f6"
          strokeOpacity=".42"
          strokeWidth="2"
        />
        <text
          x="42"
          y="66"
          fill="#f9fafb"
          fontFamily="monospace"
          fontSize="18"
          fontWeight="700"
        >
          &lt; BUILD / CREATE &gt;
        </text>
        <path d="M42 84h98M42 96h154M42 108h72" stroke="#9ca3af" strokeWidth="3" />
        <circle cx="305" cy="42" r="8" fill="#ef4444" />
      </svg>
    );
  }

  if (kind === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        className={className}
        viewBox="0 0 360 150"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="360" height="150" fill="#dbeafe" />
        <path d="M0 0h360v25L0 114Z" fill="#1d4ed8" />
        <rect x="28" y="34" width="304" height="94" fill="#fff" stroke="#111" strokeWidth="3" />
        <circle cx="78" cy="77" r="25" fill="#1e3a8a" />
        <path d="M39 120c5-20 19-30 39-30s34 10 39 30" fill="#2563eb" />
        <path d="M137 62h152M137 78h120M137 96h143M137 112h92" stroke="#111827" strokeWidth="5" />
        <path d="m0 136 120-28 68 42H0Z" fill="#ef4444" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 360 150"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="360" height="150" fill="#d1d5db" />
      <path d="M103 12h126l43 42v84H103Z" fill="#fff" stroke="#111" strokeWidth="4" />
      <path d="M229 12v43h43" fill="#fee2e2" stroke="#111" strokeWidth="4" />
      <path d="M126 75h115M126 91h128M126 107h94" stroke="#374151" strokeWidth="5" />
      <circle cx="230" cy="99" r="20" fill="#dc2626" />
      <path d="m221 99 6 6 12-14" fill="none" stroke="#fff" strokeWidth="4" />
      <path d="M0 150 66 104l40 46Z" fill="#111" />
    </svg>
  );
}

export function Contact() {
  const section = useRef<HTMLElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("bandameedijayanth@gmail.com");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  useGSAP(
    () => {
      const element = section.current;
      if (!element) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const scrollRange = {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        };

        gsap.to("[data-footer-parallax='volume']", {
          yPercent: -14,
          ease: "none",
          scrollTrigger: scrollRange,
        });

        gsap.to("[data-footer-parallax='brush']", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: scrollRange,
        });

        gsap.fromTo(
          "[data-footer-stair='left']",
          { xPercent: -35, opacity: 0.15 },
          {
            xPercent: 0,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom bottom",
              scrub: 0.4,
            },
          },
        );

        gsap.fromTo(
          "[data-footer-stair='right']",
          { xPercent: 35, opacity: 0.15 },
          {
            xPercent: 0,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom bottom",
              scrub: 0.4,
            },
          },
        );
      });

      return () => motion.revert();
    },
    { scope: section },
  );

  return (
    <section
      id="contact"
      ref={section}
      className="relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-20 md:px-12"
    >
      <InkReveal
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[68%]"
        direction="left"
      >
        <div
          aria-hidden="true"
          className="relative h-full overflow-hidden border-t-8 border-amber-500 bg-ink-wash"
        >
          <div className="absolute inset-0 bg-halftone opacity-20" />
          <div
            data-footer-parallax="volume"
            className="absolute -bottom-[0.16em] left-[-0.04em] whitespace-nowrap font-manga text-[32vw] uppercase leading-none tracking-tighter text-white/[0.055]"
          >
            Volume 01
          </div>
          <InkReveal
            className="pointer-events-none absolute bottom-0 left-0 h-40 w-[28vw] max-w-64 sm:block"
            direction="left"
            delay={0.12}
          >
            <div
              aria-hidden="true"
              data-footer-stair="left"
              className="grid h-full grid-cols-5 items-end opacity-55"
            >
              <span className="h-8 border-r border-t border-white/40 bg-black/70" />
              <span className="h-12 border-r border-t border-amber-400/50 bg-amber-950/60" />
              <span className="h-16 border-r border-t border-white/40 bg-black/70" />
              <span className="h-24 border-r border-t border-amber-400/50 bg-amber-950/60" />
              <span className="h-32 border-t border-white/40 bg-black/70" />
            </div>
          </InkReveal>
          <InkReveal
            className="pointer-events-none absolute bottom-0 right-0 h-40 w-[28vw] max-w-64"
            direction="right"
            delay={0.12}
          >
            <div
              aria-hidden="true"
              data-footer-stair="right"
              className="grid h-full grid-cols-5 items-end opacity-55"
            >
              <span className="h-32 border-r border-t border-white/40 bg-black/70" />
              <span className="h-24 border-r border-t border-amber-400/50 bg-amber-950/60" />
              <span className="h-16 border-r border-t border-white/40 bg-black/70" />
              <span className="h-12 border-r border-t border-amber-400/50 bg-amber-950/60" />
              <span className="h-8 border-t border-white/40 bg-black/70" />
            </div>
          </InkReveal>
          <div
            data-footer-parallax="brush"
            className="absolute right-[10%] top-[20%] h-16 w-[32%]"
          >
            <div className="absolute left-0 top-2 h-2 w-full rotate-[-18deg] bg-amber-400/80" />
            <div className="absolute left-[8%] top-6 h-1 w-[68%] rotate-[-18deg] bg-white/70" />
          </div>
        </div>
      </InkReveal>

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center">
        <InkReveal className="mb-14 text-center" direction="left">
          <p className="mb-3 inline-block border-2 border-black bg-white px-3 py-1 font-sans text-xs font-bold uppercase tracking-[0.2em]">
            Chapter 05 — Epilogue
          </p>
          <div className="mb-4">
            <OutlineToFillHeading>Final Chapter</OutlineToFillHeading>
          </div>
          <p className="font-sans text-lg text-gray-700 md:text-xl">
            The story continues — let&apos;s write the next arc together.
          </p>
        </InkReveal>

        <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          <InkReveal direction="left">
            <MangaPanel className="flex h-64 flex-col items-center justify-center bg-black p-8 text-white">
              <p className="mb-2 font-sans text-sm uppercase tracking-widest text-gray-400">
                Reach Out
              </p>
              <a
                href="mailto:bandameedijayanth@gmail.com"
                className="font-manga text-2xl uppercase hover:underline hover:underline-offset-8 md:text-3xl"
              >
                bandameedijayanth
                <br />
                @gmail.com
              </a>
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="border-2 border-amber-200/70 bg-black px-3 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-amber-100 transition-colors hover:border-amber-200 hover:bg-amber-200 hover:text-black"
                >
                  {copiedEmail ? "Copied!" : "Copy email"}
                </button>
                <span aria-live="polite" className="sr-only">
                  {copiedEmail ? "Email address copied to clipboard" : ""}
                </span>
              </div>
            </MangaPanel>
          </InkReveal>

          <InkReveal direction="right" delay={0.1}>
            <MangaPanel className="flex h-64 flex-col items-center justify-center p-8">
              <p className="mb-2 font-sans text-sm uppercase tracking-widest text-gray-500">
                Signal
              </p>
              <a
                href="tel:+918074674046"
                className="font-manga text-3xl hover:underline hover:underline-offset-8"
                aria-label="Call Jayanth at plus 91 80746 74046"
              >
                +91 8074674046
              </a>
            </MangaPanel>
          </InkReveal>

          <InkReveal
            className="md:col-span-2"
            direction="left"
            delay={0.12}
          >
            <MangaPanel className="bg-gray-200 p-3">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <a
                  href="https://github.com/BandameediJayanth"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Jayanth's GitHub profile in a new tab"
                  className="group overflow-hidden border-2 border-black bg-white text-black shadow-[4px_4px_0px_#111] transition-transform hover:-translate-y-1 focus-visible:-translate-y-1"
                >
                  <span className="relative block h-32 overflow-hidden bg-black">
                    <ContactArtwork kind="github" />
                    <span className="absolute right-2 top-2 bg-red-600 px-2 py-1 font-sans text-[10px] font-bold uppercase tracking-widest text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      Open archive
                    </span>
                  </span>
                  <span className="flex items-center justify-between p-4">
                    <span className="font-manga text-2xl uppercase">GitHub</span>
                    <span aria-hidden="true" className="font-manga text-xl">
                      ↗
                    </span>
                  </span>
                </a>
                <a
                  href="https://www.linkedin.com/in/bandameedi-jayanth/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Jayanth's LinkedIn profile in a new tab"
                  className="group overflow-hidden border-2 border-black bg-white text-black shadow-[4px_4px_0px_#111] transition-transform hover:-translate-y-1 focus-visible:-translate-y-1"
                >
                  <span className="relative block h-32 overflow-hidden bg-blue-900">
                    <ContactArtwork kind="linkedin" />
                    <span className="absolute right-2 top-2 bg-blue-700 px-2 py-1 font-sans text-[10px] font-bold uppercase tracking-widest text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      Connect
                    </span>
                  </span>
                  <span className="flex items-center justify-between p-4">
                    <span className="font-manga text-2xl uppercase">
                      LinkedIn
                    </span>
                    <span aria-hidden="true" className="font-manga text-xl">
                      ↗
                    </span>
                  </span>
                </a>
                <a
                  href="mailto:bandameedijayanth@gmail.com?subject=Resume%20request"
                  aria-label="Request Jayanth's resume by email"
                  className="group overflow-hidden border-2 border-black bg-white text-black shadow-[4px_4px_0px_#111] transition-transform hover:-translate-y-1 focus-visible:-translate-y-1"
                >
                  <span className="relative block h-32 overflow-hidden bg-gray-300">
                    <ContactArtwork kind="resume" />
                    <span className="absolute right-2 top-2 bg-red-600 px-2 py-1 font-sans text-[10px] font-bold uppercase tracking-widest text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      Request by email
                    </span>
                  </span>
                  <span className="flex items-center justify-between p-4">
                    <span className="font-manga text-2xl uppercase">Resume</span>
                    <span aria-hidden="true" className="font-manga text-xl">
                      ↗
                    </span>
                  </span>
                </a>
              </div>
            </MangaPanel>
          </InkReveal>
        </div>

        <InkReveal className="mt-14 w-full max-w-4xl" direction="right">
          <footer className="flex flex-col items-center justify-between gap-5 border-t border-white/30 pt-6 sm:flex-row">
            <StretchingVolumeMark />
            <a
              href="#cover"
              className="border-b-2 border-amber-400 pb-1 font-sans text-sm font-bold uppercase tracking-widest text-white transition-colors hover:text-amber-200"
            >
              Back to cover
            </a>
          </footer>
        </InkReveal>
      </div>
    </section>
  );
}
