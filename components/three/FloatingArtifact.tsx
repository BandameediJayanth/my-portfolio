"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Html } from "@react-three/drei";


function Artifact() {
    const meshRef = useRef<THREE.Mesh>(null);
  // NEW: A reference to our custom shader material
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  
  // 1. Standard React state!
  const [hovered, setHover] = useState(false);
  const [clicked, setClick] = useState(false);

  // 2. The Animation Loop
    useFrame((state, delta) => {
    if (meshRef.current) {
      const spinSpeed = hovered ? 2.0 : 0.5;
      meshRef.current.rotation.x += delta * spinSpeed;
      meshRef.current.rotation.y += delta * spinSpeed;

      const targetScale = hovered ? 1.2 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
    
    // NEW: Pass the current time from React into our GPU Shader
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

    return (
    // 1. Wrap everything in a Group!
    <group>
      
      {/* 2. The Mesh (This is the ONLY thing spinning because our meshRef is attached here) */}
      <mesh 
        ref={meshRef}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        onClick={() => setClick(!clicked)}
      >
        {clicked ? (
          <icosahedronGeometry args={[1.8, 0]} />
        ) : (
          <octahedronGeometry args={[2, 0]} />
        )}
        
        <shaderMaterial
          // ... (keep your shader code exactly as it is) ...
        />
      </mesh>

      {/* 3. The HTML is now OUTSIDE the rotating mesh, but safely inside the Group */}
      {hovered && (
        <Html 
          position={[2.5, 0, 0]} 
          center 
        >
          <div className="bg-black text-white px-4 py-2 border-2 border-white font-manga text-2xl uppercase tracking-widest whitespace-nowrap">
            Skill: WebGL
          </div>
        </Html>
      )}

    </group>
  );
}

// ... keep your export function FloatingArtifact() { ... } down here exactly as it was!
// 2. We create the Canvas (the portal to the 3D world)
export function FloatingArtifact() {
  return (
    // The Canvas will automatically stretch to fill its parent HTML container
    <Canvas>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 2]} />
      <Artifact />
    </Canvas>
  );
}
