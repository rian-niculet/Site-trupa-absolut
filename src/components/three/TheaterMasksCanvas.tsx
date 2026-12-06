'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

type MaskKind = 'comedy' | 'tragedy';

function buildMaskGeometry(kind: MaskKind): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();

  // Sculpted theatrical face silhouette
  shape.moveTo(0, 1.32);
  shape.bezierCurveTo(0.72, 1.32, 1.02, 0.85, 0.96, 0.15);
  shape.bezierCurveTo(0.92, -0.45, 0.64, -1.08, 0, -1.32);
  shape.bezierCurveTo(-0.64, -1.08, -0.92, -0.45, -0.96, 0.15);
  shape.bezierCurveTo(-1.02, 0.85, -0.72, 1.32, 0, 1.32);

  // Left eye cutout
  const leftEye = new THREE.Path();
  if (kind === 'comedy') {
    leftEye.moveTo(-0.56, 0.28);
    leftEye.quadraticCurveTo(-0.36, 0.46, -0.18, 0.28);
    leftEye.quadraticCurveTo(-0.36, 0.2, -0.56, 0.28);
  } else {
    leftEye.moveTo(-0.55, 0.34);
    leftEye.quadraticCurveTo(-0.36, 0.18, -0.18, 0.32);
    leftEye.quadraticCurveTo(-0.36, 0.44, -0.55, 0.34);
  }
  shape.holes.push(leftEye);

  // Right eye cutout
  const rightEye = new THREE.Path();
  if (kind === 'comedy') {
    rightEye.moveTo(0.18, 0.28);
    rightEye.quadraticCurveTo(0.36, 0.46, 0.56, 0.28);
    rightEye.quadraticCurveTo(0.36, 0.2, 0.18, 0.28);
  } else {
    rightEye.moveTo(0.18, 0.32);
    rightEye.quadraticCurveTo(0.36, 0.18, 0.55, 0.34);
    rightEye.quadraticCurveTo(0.36, 0.44, 0.18, 0.32);
  }
  shape.holes.push(rightEye);

  // Expressive mouth cutout
  const mouth = new THREE.Path();
  if (kind === 'comedy') {
    mouth.moveTo(-0.46, -0.34);
    mouth.quadraticCurveTo(0, -0.46, 0.46, -0.34);
    mouth.quadraticCurveTo(0.32, -0.86, 0, -0.88);
    mouth.quadraticCurveTo(-0.32, -0.86, -0.46, -0.34);
  } else {
    mouth.moveTo(-0.42, -0.76);
    mouth.quadraticCurveTo(0, -0.38, 0.42, -0.76);
    mouth.quadraticCurveTo(0.24, -0.62, 0, -0.6);
    mouth.quadraticCurveTo(-0.24, -0.62, -0.42, -0.76);
  }
  shape.holes.push(mouth);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 2,
    bevelSize: 0.06,
    bevelThickness: 0.08,
    curveSegments: 32,
  });

  geo.center();

  // Subtle theatrical curvature along X so the mask feels sculpted, not flat
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setZ(i, z - x * x * 0.22);
  }
  geo.computeVertexNormals();
  return geo;
}

function TheaterMaskMesh({
  kind,
  position,
  rotation,
  palette,
}: {
  kind: MaskKind;
  position: [number, number, number];
  rotation: [number, number, number];
  palette: 'gold' | 'crimson';
}) {
  const geometry = useMemo(() => buildMaskGeometry(kind), [kind]);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const pointerX = state.pointer.x * 0.16;
    const pointerY = state.pointer.y * 0.12;
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      rotation[1] + Math.sin(t * 0.7 + (kind === 'comedy' ? 0 : 1.4)) * 0.14 + pointerX,
      0.06
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      rotation[0] - pointerY,
      0.06
    );
  });

  const isGold = palette === 'gold';

  return (
    <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.45}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        position={position}
        rotation={rotation}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={isGold ? '#E2B94B' : '#7D0B19'}
          metalness={isGold ? 0.88 : 0.42}
          roughness={isGold ? 0.22 : 0.28}
          clearcoat={0.85}
          clearcoatRoughness={0.18}
          emissive={isGold ? '#5C4309' : '#330308'}
          emissiveIntensity={0.28}
        />
      </mesh>
    </Float>
  );
}

function GoldHaloRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.12;
  });

  return (
    <mesh ref={ringRef} position={[0, 0, -0.7]}>
      <torusGeometry args={[1.95, 0.025, 16, 96]} />
      <meshStandardMaterial
        color="#D4AF37"
        metalness={0.95}
        roughness={0.18}
        emissive="#8F6B14"
        emissiveIntensity={0.4}
      />
    </mesh>
  );
}

export default function TheaterMasksCanvas({
  variant = 'duet',
  className = '',
}: {
  variant?: 'duet' | 'comedy' | 'tragedy';
  className?: string;
}) {
  return (
    <div className={`relative h-full w-full ${className}`} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.2], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.5} color="#fff2d6" />
        <spotLight
          position={[4, 5, 6]}
          angle={0.45}
          penumbra={0.8}
          intensity={95}
          color="#F7D774"
        />
        <pointLight position={[-4, -2, 4]} intensity={35} color="#DC2626" />
        <pointLight position={[0, 3, -3]} intensity={25} color="#D4AF37" />

        <GoldHaloRing />

        {variant === 'duet' ? (
          <>
            <TheaterMaskMesh
              kind="comedy"
              palette="gold"
              position={[-0.78, 0.14, 0.2]}
              rotation={[0.05, 0.24, 0.12]}
            />
            <TheaterMaskMesh
              kind="tragedy"
              palette="crimson"
              position={[0.78, -0.14, -0.05]}
              rotation={[-0.04, -0.26, -0.12]}
            />
          </>
        ) : variant === 'comedy' ? (
          <TheaterMaskMesh
            kind="comedy"
            palette="gold"
            position={[0, 0, 0.1]}
            rotation={[0.04, 0.12, 0.06]}
          />
        ) : (
          <TheaterMaskMesh
            kind="tragedy"
            palette="crimson"
            position={[0, 0, 0.1]}
            rotation={[-0.04, -0.12, -0.06]}
          />
        )}

        <Sparkles
          count={38}
          scale={5.2}
          size={2.4}
          speed={0.35}
          opacity={0.7}
          color="#F3D37A"
        />
      </Canvas>
    </div>
  );
}
