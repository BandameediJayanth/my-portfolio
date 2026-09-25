"use client"; // This must run in the browser to control the scroll!

import { ReactNode } from "react";
import { ReactLenis } from "lenis/react";

export function SmoothScrolling({ children }: { children: ReactNode }) {
  return (
    // 'root' tells Lenis to take over the main browser scrollbar
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5 }}>
      {children}
    </ReactLenis>
  );
}