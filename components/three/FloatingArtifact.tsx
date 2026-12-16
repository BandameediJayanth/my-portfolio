"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/utils";

type ArtifactVariant = "prism" | "signal";

function Artifact({
  variant,
  reducedMotion,
  onVariantChange,
}: {
  variant: ArtifactVariant;
  reducedMotion: boolean;
  onVariantChange: () => void;
}) {
  const assemblyRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const assembly = assemblyRef.current;
    const core = coreRef.current;
    if (!assembly || !core) return;

    const time = state.clock.elapsedTime;
    assembly.rotation.y += delta * (hovered ? 0.45 : 0.14);
    assembly.rotation.x = Math.sin(time * 0.4) * 0.08;
    assembly.position.y = Math.sin(time * 0.8) * 0.1;
    core.scale.setScalar(
      THREE.MathUtils.damp(core.scale.x, hovered ? 1.08 : 1, 8, delta),
    );
  });

  return (
    <group ref={assemblyRef}>
      <mesh
        ref={coreRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={(event) => {
          event.stopPropagation();
          onVariantChange();
        }}
      >
        {variant === "prism" ? (
          <octahedronGeometry args={[1.25, 0]} />
        ) : (
          <icosahedronGeometry args={[1.25, 0]} />
        )}
        <meshStandardMaterial
          color="#dc2626"
          flatShading
          metalness={0.18}
          roughness={0.34}
        />
      </mesh>

      <mesh rotation={[0.8, 0.2, 0.35]}>
        <torusGeometry args={[1.85, 0.025, 8, 96]} />
        <meshStandardMaterial color="#111111" roughness={0.55} />
      </mesh>

      <mesh position={[1.85, 0.9, -0.15]} rotation={[0.4, 0.3, 0.7]}>
        <boxGeometry args={[0.42, 0.58, 0.12]} />
        <meshStandardMaterial color="#f8f9fa" roughness={0.72} />
      </mesh>

      <mesh position={[-1.95, -0.75, 0.2]} rotation={[0.4, 0.5, 0.2]}>
        <dodecahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color="#111111" flatShading roughness={0.5} />
      </mesh>

      <mesh position={[0.4, 1.75, 0.1]}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshStandardMaterial color="#dc2626" roughness={0.4} />
      </mesh>

      <mesh position={[-1.25, 1.3, -0.25]} rotation={[0.2, 0.4, 0.6]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#111111" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function FloatingArtifact({
  variant,
  onVariantChange,
}: {
  variant: ArtifactVariant;
  onVariantChange: () => void;
}) {
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 0, 7.4], fov: 38 }}
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ alpha: true, antialias: true }}
      style={{ position: "absolute", inset: 0, height: "100%", width: "100%" }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight intensity={2.5} position={[3, 4, 5]} />
      <pointLight color="#dc2626" intensity={8} position={[-3, -1, 3]} />
      <Artifact
        variant={variant}
        reducedMotion={reducedMotion}
        onVariantChange={onVariantChange}
      />
    </Canvas>
  );
}
