"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// Photo Plane with exact 3:4 aspect ratio (961x1280) and zero distortion
function PhotoPlane({ url }: { url: string }) {
  const texture = useTexture(url);

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
  }, [texture]);

  return (
    <group>
      {/* Subtle dark ambient backing plane behind cutout */}
      <mesh position={[0, 0, -0.04]}>
        <planeGeometry args={[2.45, 3.25]} />
        <meshBasicMaterial
          color="#08090D"
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Main photo plane: completely transparent background, zero distortion */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[2.4, 3.2]} />
        <meshBasicMaterial
          map={texture}
          transparent={true}
          alphaTest={0.02}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// 2–3 Glowing Torus Rings in Blue and Violet
function OrbitingRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ring1.current) {
      ring1.current.rotation.x += delta * 0.35;
      ring1.current.rotation.y += delta * 0.45;
    }
    if (ring2.current) {
      ring2.current.rotation.y -= delta * 0.4;
      ring2.current.rotation.z += delta * 0.3;
    }
    if (ring3.current) {
      ring3.current.rotation.x += delta * 0.25;
      ring3.current.rotation.z -= delta * 0.35;
    }
  });

  return (
    <group>
      {/* Outer Blue Torus Ring */}
      <mesh ref={ring1} rotation={[0.4, 0.2, 0]}>
        <torusGeometry args={[2.1, 0.018, 16, 64]} />
        <meshBasicMaterial color="#477BFF" transparent opacity={0.85} />
      </mesh>

      {/* Mid Violet Torus Ring */}
      <mesh ref={ring2} rotation={[-0.5, 0.6, 0]}>
        <torusGeometry args={[2.35, 0.015, 16, 64]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.75} />
      </mesh>

      {/* Inner Accent Ring */}
      <mesh ref={ring3} rotation={[0.8, -0.4, 0.3]}>
        <torusGeometry args={[1.9, 0.012, 16, 64]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

// Small floating icosahedron / octahedron wireframe/metallic shapes
function FloatingShapes() {
  const shape1 = useRef<THREE.Mesh>(null);
  const shape2 = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (shape1.current) {
      shape1.current.position.y = 1.6 + Math.sin(t * 1.5) * 0.12;
      shape1.current.rotation.x = t * 0.8;
      shape1.current.rotation.y = t * 0.6;
    }
    if (shape2.current) {
      shape2.current.position.y = -1.6 + Math.cos(t * 1.3) * 0.12;
      shape2.current.rotation.x = -t * 0.7;
      shape2.current.rotation.z = t * 0.5;
    }
  });

  return (
    <group>
      {/* Octahedron top right */}
      <mesh ref={shape1} position={[1.65, 1.6, 0.4]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color="#477BFF"
          wireframe
          emissive="#477BFF"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Icosahedron bottom left */}
      <mesh ref={shape2} position={[-1.65, -1.6, 0.3]}>
        <icosahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial
          color="#8B5CF6"
          wireframe
          emissive="#8B5CF6"
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

// ~300 Subtle Floating Particles
function SubtleParticles({ count = 300 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const color1 = new THREE.Color("#477BFF");
    const color2 = new THREE.Color("#8B5CF6");

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;

      const mixed = color1.clone().lerp(color2, Math.random());
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
      pointsRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Interactive Scene Container (Bobbing + Mouse Tilt max ±12°)
function InteractiveScene({ photoUrl }: { photoUrl: string }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;

    // Gentle floating bob
    groupRef.current.position.y = Math.sin(t * 1.4) * 0.08;

    // Mouse tilt interaction (max ±12° => ~0.21 rad)
    const maxTilt = 0.209; // 12 degrees in radians
    const targetRotX = -THREE.MathUtils.clamp(pointer.y * 0.25, -maxTilt, maxTilt);
    const targetRotY = THREE.MathUtils.clamp(pointer.x * 0.25, -maxTilt, maxTilt);

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.08
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.08
    );
  });

  return (
    <group ref={groupRef}>
      <PhotoPlane url={photoUrl} />
      <OrbitingRings />
      <FloatingShapes />
    </group>
  );
}

export default function HeroCanvasClient({ photoUrl }: { photoUrl: string }) {
  return (
    <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[540px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.9} />
        <pointLight position={[3, 3, 3]} intensity={1.2} color="#477BFF" />
        <pointLight position={[-3, -3, 3]} intensity={1.0} color="#8B5CF6" />

        <SubtleParticles count={300} />
        <InteractiveScene photoUrl={photoUrl} />
      </Canvas>
    </div>
  );
}
