"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function RotBox() {
  const ref = useRef<any>(null);
  useFrame((_, d) => {
    if (ref.current) {
      ref.current.rotation.x += d * 0.6;
      ref.current.rotation.y += d * 0.4;
    }
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[1.6, 1.0, 0.12]} />
      <meshStandardMaterial metalness={0.9} roughness={0.2} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div style={{ height: 340 }}>
      <Canvas camera={{ position: [2.2, 1.2, 2.2], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 3, 4]} intensity={1.2} />
        <RotBox />
      </Canvas>
    </div>
  );
}
