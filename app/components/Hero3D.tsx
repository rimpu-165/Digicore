'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Points, PointMaterial } from '@react-three/drei';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';

function FloatingSphere() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.1;
    mesh.current.rotation.x += delta * 0.05;
  });
  return (
    <Sphere args={[1.6, 32, 32]} ref={mesh}>
      <meshStandardMaterial color="#8b5cf6" wireframe transparent opacity={0.25} />
    </Sphere>
  );
}

function StarField() {
  // Deterministic points for hydration stability
  const positions = useMemo(() => {
    const pts = [];
    let seed = 42;
    const rand = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };
    for (let i = 0; i < 400; i++) {
      const r = 4 * rand() + 2;
      const theta = rand() * 2 * Math.PI;
      const phi = Math.acos(2 * rand() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      pts.push(x, y, z);
    }
    return new Float32Array(pts);
  }, []);

  return (
    <Points positions={positions} stride={3}>
      <PointMaterial transparent color="#8b5cf6" size={0.04} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#000000']} />
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <directionalLight position={[3, 2, 2]} intensity={1.1} />
          <FloatingSphere />
          <StarField />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.3} />
      </Canvas>
    </div>
  );
}

