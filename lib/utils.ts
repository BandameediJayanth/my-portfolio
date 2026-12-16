import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// This function intelligently merges Tailwind classes and resolves conflicts.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
