"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Compass, RotateCw } from "lucide-react";
import * as THREE from "three";

function CentralCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.x += delta * 0.2;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y -= delta * 0.25;
      outerRef.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <group>
      {/* Central Icosahedron Wireframe */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial
          color="#8B5CF6"
          wireframe
          emissive="#8B5CF6"
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* Outer Torus Knot */}
      <mesh ref={outerRef}>
        <torusGeometry args={[3.2, 0.04, 16, 100]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.7} />
      </mesh>

      {/* Second Orbital Ring */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.6, 0.03, 16, 100]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.8} />
      </mesh>

      {/* Point light in center */}
      <pointLight color="#477BFF" intensity={2} distance={10} />
      <pointLight color="#8B5CF6" intensity={1.5} distance={10} />
    </group>
  );
}

function FloatingNodes() {
  const nodes = [
    { pos: [3.5, 1.5, -2] as [number, number, number], color: "#477BFF", size: 0.3 },
    { pos: [-3, 2, 1] as [number, number, number], color: "#8B5CF6", size: 0.25 },
    { pos: [2, -2.5, 2] as [number, number, number], color: "#38BDF8", size: 0.35 },
    { pos: [-3.5, -1.8, -1.5] as [number, number, number], color: "#EC4899", size: 0.28 },
    { pos: [0, 3.2, 2.5] as [number, number, number], color: "#60A5FA", size: 0.32 },
  ];

  return (
    <>
      {nodes.map((node, i) => (
        <Float key={i} speed={2} rotationIntensity={1.5} floatIntensity={2}>
          <mesh position={node.pos}>
            <octahedronGeometry args={[node.size, 0]} />
            <meshStandardMaterial
              color={node.color}
              wireframe
              emissive={node.color}
              emissiveIntensity={0.6}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function ThreeWorldModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-[#05060A]/95 backdrop-blur-xl flex flex-col"
        >
          {/* Header Controls */}
          <div className="absolute top-0 inset-x-0 z-10 px-6 py-5 flex items-center justify-between border-b border-white/[0.08] bg-[#050507]/75 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-500/40 flex items-center justify-center text-violet-400 shadow-glow-violet">
                <Sparkles className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-sm font-heading font-semibold text-white tracking-wide flex items-center gap-2">
                  <span>3D Interactive World</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/40 uppercase font-mono">
                    Live R3F Canvas
                  </span>
                </h3>
                <p className="text-xs text-neutral-400">
                  Drag to rotate • Scroll to zoom • Explore Vikas&apos;s digital space
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-neutral-800 text-xs text-neutral-400 font-mono">
                <Compass className="w-3.5 h-3.5 text-violet-400 animate-spin" />
                <span>OrbitControls Active</span>
              </div>

              <button
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-xl bg-surface hover:bg-neutral-800 border border-neutral-700 text-neutral-200 hover:text-white text-xs font-medium flex items-center gap-2 transition-colors shadow-sm"
              >
                <X className="w-4 h-4" />
                <span>Exit 3D World</span>
              </button>
            </div>
          </div>

          {/* 3D Scene */}
          <div className="flex-1 w-full h-full pt-16">
            <Canvas
              camera={{ position: [0, 0, 7], fov: 60 }}
              gl={{ antialias: true, alpha: true }}
              dpr={[1, 1.5]}
            >
              <ambientLight intensity={0.4} />
              <Stars radius={50} depth={50} count={3000} factor={4} saturation={0.5} fade speed={1.5} />
              <CentralCore />
              <FloatingNodes />
              <OrbitControls
                enableZoom={true}
                enablePan={true}
                enableRotate={true}
                autoRotate={true}
                autoRotateSpeed={0.8}
                maxDistance={15}
                minDistance={3}
              />
            </Canvas>
          </div>

          {/* Bottom HUD Hint */}
          <div className="absolute bottom-6 inset-x-0 pointer-events-none flex justify-center">
            <div className="px-4 py-2 rounded-full bg-surface/90 border border-neutral-800/80 text-xs text-neutral-300 font-mono flex items-center gap-2 backdrop-blur-md shadow-lg pointer-events-auto">
              <RotateCw className="w-3.5 h-3.5 text-violet-400 animate-spin" />
              <span>Use Left Mouse Click + Drag to rotate freely</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
