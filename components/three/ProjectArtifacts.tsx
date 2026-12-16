"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/utils";
import { projects, type ProjectId } from "@/lib/projects";

function ProjectArtifact({
  id,
  position,
  selected,
  exploded,
  reducedMotion,
}: {
  id: ProjectId;
  position: [number, number, number];
  selected: boolean;
  exploded: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const fragmentsRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const core = coreRef.current;
    const fragments = fragmentsRef.current;
    if (!group || !core || !fragments) return;

    const targetScale = selected ? 1.1 : 0.62;
    const targetCoreScale = selected && exploded ? 0.86 : 1;
    const targetFragmentScale = selected && exploded ? 1.45 : 1;
    if (reducedMotion) {
      group.scale.setScalar(targetScale);
      core.scale.setScalar(targetCoreScale);
      fragments.scale.setScalar(targetFragmentScale);
      return;
    }

    const time = state.clock.elapsedTime;
    group.scale.setScalar(
      THREE.MathUtils.damp(group.scale.x, targetScale, 7, delta),
    );
    core.scale.setScalar(
      THREE.MathUtils.damp(core.scale.x, targetCoreScale, 7, delta),
    );
    fragments.scale.setScalar(
      THREE.MathUtils.damp(fragments.scale.x, targetFragmentScale, 7, delta),
    );
    group.rotation.y += delta * (selected ? 0.28 : 0.08);
    group.position.y = position[1] + Math.sin(time * 0.7 + position[0]) * 0.06;
  });

  return (
    <group ref={groupRef} position={position}>
      {id === "dualmind" && (
        <>
          <group ref={coreRef}>
            <mesh>
              <icosahedronGeometry args={[0.76, 1]} />
              <meshStandardMaterial
                color="#dc2626"
                flatShading
                metalness={0.16}
                roughness={0.32}
              />
            </mesh>
          </group>
          <group ref={fragmentsRef}>
            <mesh rotation={[0.75, 0.1, 0.2]}>
              <torusGeometry args={[1.06, 0.025, 8, 64]} />
              <meshStandardMaterial color="#111111" roughness={0.55} />
            </mesh>
            <mesh position={[0.95, 0.55, 0.2]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#111111" />
            </mesh>
            <mesh position={[-0.95, -0.5, 0.2]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#f8f9fa" />
            </mesh>
          </group>
        </>
      )}

      {id === "mlops" && (
        <>
          <group ref={coreRef}>
            <mesh>
              <boxGeometry args={[0.58, 0.58, 0.58]} />
              <meshStandardMaterial
                color="#111111"
                flatShading
                metalness={0.12}
                roughness={0.42}
              />
            </mesh>
          </group>
          <group ref={fragmentsRef}>
            <mesh position={[-0.78, 0.58, 0.05]}>
              <boxGeometry args={[0.34, 0.34, 0.34]} />
              <meshStandardMaterial color="#dc2626" flatShading />
            </mesh>
            <mesh position={[0.78, -0.58, 0.05]}>
              <boxGeometry args={[0.34, 0.34, 0.34]} />
              <meshStandardMaterial color="#f8f9fa" flatShading />
            </mesh>
            <mesh position={[-0.4, 0.28, 0]}>
              <boxGeometry args={[0.55, 0.035, 0.035]} />
              <meshStandardMaterial color="#111111" />
            </mesh>
            <mesh position={[0.4, -0.28, 0]}>
              <boxGeometry args={[0.55, 0.035, 0.035]} />
              <meshStandardMaterial color="#111111" />
            </mesh>
          </group>
        </>
      )}

      {id === "gaming-assistant" && (
        <>
          <group ref={coreRef}>
            <mesh>
              <torusKnotGeometry args={[0.58, 0.18, 72, 10]} />
              <meshStandardMaterial
                color="#dc2626"
                metalness={0.18}
                roughness={0.32}
              />
            </mesh>
          </group>
          <group ref={fragmentsRef}>
            <mesh position={[0.92, 0.62, 0.1]}>
              <octahedronGeometry args={[0.22, 0]} />
              <meshStandardMaterial color="#111111" flatShading />
            </mesh>
            <mesh position={[-0.88, -0.62, 0.1]}>
              <octahedronGeometry args={[0.18, 0]} />
              <meshStandardMaterial color="#f8f9fa" flatShading />
            </mesh>
            <mesh rotation={[0.2, 0.5, 0.8]}>
              <torusGeometry args={[1.05, 0.025, 8, 64]} />
              <meshStandardMaterial color="#111111" roughness={0.55} />
            </mesh>
          </group>
        </>
      )}
    </group>
  );
}

export function ProjectArtifacts({
  selectedProject,
  exploded,
}: {
  selectedProject: ProjectId;
  exploded: boolean;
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
      camera={{ position: [0, 0, 5.8], fov: 38 }}
      dpr={[1, 1.4]}
      fallback={
        <div className="flex h-full items-center justify-center bg-[#0b0d12]/90 p-8 text-center font-manga text-xl uppercase text-gray-300">
          3D preview unavailable
        </div>
      }
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ alpha: true, antialias: true }}
      style={{ position: "absolute", inset: 0, height: "100%", width: "100%" }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight intensity={2.2} position={[3, 4, 5]} />
      <pointLight color="#dc2626" intensity={6} position={[-3, 1, 3]} />
      <pointLight color="#fbbf24" intensity={3} position={[3, -2, 2]} />
      {projects
        .filter((project) => project.id === selectedProject)
        .map((project) => (
          <ProjectArtifact
            key={project.id}
            id={project.id}
            position={[0, 0, 0]}
            selected
            exploded={exploded}
            reducedMotion={reducedMotion}
          />
        ))}
    </Canvas>
  );
}
