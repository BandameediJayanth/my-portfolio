"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/utils";

type Emblem = "brush" | "seal";

function EmblemModel({
  emblem,
  reducedMotion,
  onEmblemChange,
}: {
  emblem: Emblem;
  reducedMotion: boolean;
  onEmblemChange: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group || reducedMotion) return;

    group.rotation.y += delta * (hovered ? 0.4 : 0.14);
    group.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.06;
    group.scale.setScalar(
      THREE.MathUtils.damp(group.scale.x, hovered ? 1.08 : 1, 8, delta),
    );
  });

  const handleChange = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
    onEmblemChange();
  };

  return (
    <group ref={groupRef}>
      {emblem === "brush" ? (
        <group rotation={[0, 0, -0.55]}>
          <mesh
            position={[0, 0.12, 0]}
            onClick={handleChange}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
          >
            <cylinderGeometry args={[0.075, 0.11, 1.25, 8]} />
            <meshStandardMaterial
              color="#111111"
              flatShading
              metalness={0.12}
              roughness={0.36}
            />
          </mesh>
          <mesh position={[0, -0.58, 0]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.13, 0.42, 8]} />
            <meshStandardMaterial color="#111111" flatShading />
          </mesh>
          <mesh position={[0, -0.39, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.105, 0.035, 8, 24]} />
            <meshStandardMaterial color="#dc2626" metalness={0.3} />
          </mesh>
          <mesh position={[0.12, 0.93, 0.08]} rotation={[0.3, 0.2, 0.6]}>
            <dodecahedronGeometry args={[0.17, 0]} />
            <meshStandardMaterial color="#dc2626" flatShading />
          </mesh>
        </group>
      ) : (
        <>
          <mesh
            onClick={handleChange}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
          >
            <dodecahedronGeometry args={[0.7, 0]} />
            <meshStandardMaterial
              color="#dc2626"
              flatShading
              metalness={0.16}
              roughness={0.34}
            />
          </mesh>
          <mesh rotation={[0.7, 0.2, 0.5]}>
            <torusGeometry args={[1.02, 0.035, 8, 48]} />
            <meshStandardMaterial color="#111111" roughness={0.5} />
          </mesh>
          <mesh position={[0.82, 0.62, 0.1]}>
            <octahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#111111" flatShading />
          </mesh>
          <mesh position={[-0.85, -0.5, 0.1]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color="#f8f9fa" />
          </mesh>
        </>
      )}
    </group>
  );
}

export function ProfileEmblem({
  emblem,
  onEmblemChange,
}: {
  emblem: Emblem;
  onEmblemChange: () => void;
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
      camera={{ position: [0, 0, 4.5], fov: 36 }}
      dpr={[1, 1.25]}
      fallback={
        <div className="flex h-full items-center justify-center p-4 text-center font-manga text-sm uppercase">
          The ink emblem
        </div>
      }
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ alpha: true, antialias: true }}
      style={{ position: "absolute", inset: 0, height: "100%", width: "100%" }}
    >
      <ambientLight intensity={1.6} />
      <directionalLight intensity={2.2} position={[3, 4, 5]} />
      <pointLight color="#dc2626" intensity={5} position={[-2, 1, 2]} />
      <EmblemModel
        emblem={emblem}
        reducedMotion={reducedMotion}
        onEmblemChange={onEmblemChange}
      />
    </Canvas>
  );
}
