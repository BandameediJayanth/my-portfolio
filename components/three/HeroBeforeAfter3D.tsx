"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/utils";

function SculptedInkCore({
  reducedMotion,
  pointerOffset,
}: {
  reducedMotion: boolean;
  pointerOffset: { x: number; y: number };
}) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const inner = innerRef.current;
    const ringA = ringARef.current;
    const ringB = ringBRef.current;
    if (!group || !inner || !ringA || !ringB) return;

    if (reducedMotion) {
      group.rotation.set(0.2, 0.4, 0);
      return;
    }

    const t = state.clock.elapsedTime;
    group.rotation.y = THREE.MathUtils.damp(
      group.rotation.y,
      t * 0.28 + pointerOffset.x * 0.65,
      5,
      delta,
    );
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      Math.sin(t * 0.45) * 0.14 + pointerOffset.y * 0.45,
      5,
      delta,
    );
    group.position.y = Math.sin(t * 0.9) * 0.08;

    inner.rotation.z += delta * 0.22;
    ringA.rotation.z -= delta * 0.18;
    ringB.rotation.x += delta * 0.15;
  });

  return (
    <group ref={groupRef}>
      {/* Central sculpted dark-ink monolith */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color="#111418"
          flatShading
          metalness={0.55}
          roughness={0.28}
        />
      </mesh>

      {/* Glowing amber wireframe cage around the core */}
      <mesh scale={1.18}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshBasicMaterial color="#fbbf24" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Orbital ink rings */}
      <mesh ref={ringARef} rotation={[0.9, 0.3, 0.2]}>
        <torusGeometry args={[1.75, 0.03, 12, 96]} />
        <meshStandardMaterial
          color="#fde68a"
          metalness={0.75}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ringBRef} rotation={[-0.7, 0.6, 0.4]}>
        <torusGeometry args={[2.05, 0.018, 12, 96]} />
        <meshStandardMaterial
          color="#d97706"
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>

      {/* Floating amber satellite nodes */}
      <mesh position={[1.75, 0.7, 0.2]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color="#fde68a" metalness={0.5} roughness={0.25} />
      </mesh>
      <mesh position={[-1.65, -0.75, -0.15]}>
        <octahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial color="#d97706" metalness={0.4} roughness={0.35} />
      </mesh>
    </group>
  );
}

function WireframeBlueprintOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#07080b]"
    >
      {/* Blueprint coordinate grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(253,230,138,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(253,230,138,0.18) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Isometric 2D wireframe schematic matching the 3D core */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full p-8 opacity-85"
        preserveAspectRatio="xMidYMid meet"
      >
        <g
          fill="none"
          stroke="#a68d62"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        >
          <circle cx="200" cy="200" r="136" />
          <ellipse cx="200" cy="200" rx="156" ry="54" transform="rotate(-24 200 200)" />
          <ellipse cx="200" cy="200" rx="156" ry="54" transform="rotate(32 200 200)" />
        </g>
        <g fill="none" stroke="#fde68a" strokeWidth="1.4" opacity="0.85">
          <polygon points="200,96 286,148 286,252 200,304 114,252 114,148" />
          <polygon points="200,122 264,162 264,238 200,278 136,238 136,162" />
          <line x1="200" y1="96" x2="200" y2="304" />
          <line x1="114" y1="148" x2="286" y2="252" />
          <line x1="286" y1="148" x2="114" y2="252" />
        </g>
        <circle cx="200" cy="200" r="4" fill="#fde68a" />
        <text
          x="24"
          y="372"
          fill="#a68d62"
          fontFamily="monospace"
          fontSize="11"
          letterSpacing="2"
        >
          WIREFRAME // LOGIC_BLUEPRINT
        </text>
      </svg>
    </div>
  );
}

export function HeroBeforeAfter3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(52);
  const [dragging, setDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  const updateSplitFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, Math.round(raw))));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (stage) {
      const rect = stage.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      setPointerOffset({ x: nx, y: ny });
    }
    if (dragging) {
      updateSplitFromClientX(event.clientX);
    }
  };

  const handlePointerUp = () => setDragging(false);

  const handleSliderKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSplit((prev) => Math.max(8, prev - 4));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSplit((prev) => Math.min(92, prev + 4));
    }
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative h-full w-full select-none touch-none overflow-hidden"
    >
      {/* BEFORE Layer: Wireframe Blueprint */}
      <WireframeBlueprintOverlay />

      {/* AFTER Layer: Sculpted 3D WebGL Scene */}
      <div
        className="absolute inset-0 bg-[#0d1117]"
        style={{
          clipPath: `inset(0 0 0 ${split}%)`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ink-sparks opacity-60"
        />
        <Canvas
          aria-hidden="true"
          camera={{ position: [0, 0, 5.4], fov: 40 }}
          dpr={[1, 1.5]}
          frameloop={reducedMotion ? "demand" : "always"}
          gl={{ alpha: true, antialias: true }}
          fallback={
            <div className="flex h-full items-center justify-center p-6 text-center font-manga text-lg uppercase text-amber-100">
              3D Sculpted Ink Core
            </div>
          }
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          <ambientLight intensity={1.3} />
          <directionalLight intensity={2.4} position={[3, 4, 5]} color="#fffbeb" />
          <pointLight color="#f59e0b" intensity={8} position={[-3, -2, 3]} />
          <pointLight color="#fde68a" intensity={5} position={[3, 2, -2]} />
          <SculptedInkCore
            reducedMotion={reducedMotion}
            pointerOffset={pointerOffset}
          />
        </Canvas>
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute bottom-4 left-4 z-10 border border-amber-200/40 bg-black/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-100">
        Before · Wireframe
      </span>
      <span className="pointer-events-none absolute bottom-4 right-4 z-10 border border-amber-300 bg-amber-300 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-black">
        After · 3D Ink
      </span>

      {/* Draggable & Keyboard-Accessible Divider Handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Before and after 3D hero comparison"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={split}
        onKeyDown={handleSliderKeyDown}
        className="absolute inset-y-0 z-20 flex w-8 -translate-x-1/2 cursor-ew-resize items-center justify-center focus-visible:outline-none"
        style={{ left: `${split}%` }}
      >
        <div className="h-full w-0.5 bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.75)]" />
        <div className="absolute flex h-9 w-9 items-center justify-center border-2 border-amber-200 bg-black font-mono text-[10px] font-bold text-amber-200 shadow-[3px_3px_0px_rgba(217,119,6,0.65)]">
          ↔
        </div>
      </div>
    </div>
  );
}
