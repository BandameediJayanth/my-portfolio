"use client";

import { Hero } from "@/components/sections/Hero";
import { SkillTree } from "@/components/sections/SkillTree";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="bg-halftone flex flex-col overflow-hidden">
      <Hero />
      <SkillTree />
      <Projects />
      <Contact />
    </main>
  );
}