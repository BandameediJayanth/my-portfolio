import { ReactNode } from "react";
import { cn } from "../../lib/utils"; // Importing our utility function!

// Defining the types for TypeScript
interface MangaPanelProps {
  children: ReactNode;
  className?: string;
}

export function MangaPanel({ children, className }: MangaPanelProps) {
  return (
    <div 
      className={cn(
        // Added 'manga-panel' so GSAP can find all of them easily
        "manga-panel border-4 border-black bg-white overflow-hidden", 
        className
      )}
    >
      {children}
    </div>
  );
}