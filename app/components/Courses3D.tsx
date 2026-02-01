'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function GeometricShapes() {
  const boxRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (boxRef.current) {
      boxRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      boxRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
    if (octaRef.current) {
      octaRef.current.rotation.x = -state.clock.elapsedTime * 0.3;
      octaRef.current.rotation.y = -state.clock.elapsedTime * 0.4;
    }
  });

  return (
    <>
      <mesh ref={boxRef} position={[-2, 0, 0]}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial
          color="#3b82f6"
          wireframe
          emissive="#3b82f6"
          emissiveIntensity={0.4}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh ref={octaRef} position={[2, 0, 0]}>
        <octahedronGeometry args={[1.2]} />
        <meshStandardMaterial
          color="#8b5cf6"
          wireframe
          emissive="#8b5cf6"
          emissiveIntensity={0.4}
          transparent
          opacity={0.7}
        />
      </mesh>
    </>
  );
}

export default function Courses3D() {
  return (
    <div className="absolute inset-0 opacity-25 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#3b82f6" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#8b5cf6" />
        <GeometricShapes />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
}

