import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { StatWindow } from "@/components/sections/StatWindow";
import { SkillTree } from "@/components/sections/SkillTree";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { ChapterNav } from "@/components/ui/ChapterNav";
import { InkBrushSpine } from "@/components/ui/InkBrushSpine";
import { PixelInkTransition } from "@/components/ui/PixelInkTransition";
import { ReadingProgressBar } from "@/components/ui/ReadingProgressBar";

export default function Home() {
  return (
    <>
      <ReadingProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-black focus:shadow-[4px_4px_0px_#111]"
      >
        Skip to content
      </a>
      <a
        href="#contact"
        className="fixed left-4 top-4 z-40 hidden items-center gap-2.5 border-2 border-amber-200/70 bg-black/85 px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-widest text-amber-100 shadow-[4px_4px_0px_rgba(217,119,6,0.45)] backdrop-blur-md transition-colors hover:border-amber-200 hover:bg-amber-200 hover:text-black sm:inline-flex"
      >
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
        />
        Online · Let&apos;s Connect
      </a>
      <ChapterNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="bg-halftone relative flex flex-col overflow-hidden"
      >
        <InkBrushSpine />
        <Hero />
        <PixelInkTransition direction="to-light" />
        <About />
        <StatWindow />
        <SkillTree />
        <PixelInkTransition direction="to-dark" />
        <Projects />
        <PixelInkTransition direction="to-light" />
        <Contact />
      </main>
    </>
  );
}