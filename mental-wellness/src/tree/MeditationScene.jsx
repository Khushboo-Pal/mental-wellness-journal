import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import FloatingSphere from "./FloatingSphere";

export default function MeditationScene() {
  return (
    <Canvas camera={{ position: [0, 2, 6] }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <Stars radius={100} depth={50} count={5000} factor={4} fade />

      <Float speed={3} rotationIntensity={2} floatIntensity={2}>
        <FloatingSphere position={[0, 0, 0]} color="teal" />
        <FloatingSphere position={[2, 1, -2]} color="purple" />
        <FloatingSphere position={[-2, -1, 1]} color="pink" />
      </Float>

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}
