'use client';

import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';

interface SculptureCanvasProps {
  dimmed?: boolean;
  accentColor?: string;
  onContextLost?: () => void;
}

function subscribeDocumentVisibility(callback: () => void): () => void {
  document.addEventListener('visibilitychange', callback);
  return () => {
    document.removeEventListener('visibilitychange', callback);
  };
}

function getDocumentHiddenSnapshot(): boolean {
  if (typeof document === 'undefined') return false;
  return document.hidden;
}

function getServerHiddenSnapshot(): boolean {
  return false;
}

interface ObsidianRigProps {
  paused: boolean;
  accentColor?: string;
}

function ObsidianSculptureRig({ paused, accentColor }: ObsidianRigProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const outerBladeRef = useRef<THREE.Mesh>(null);
  const innerBladeRef = useRef<THREE.Mesh>(null);
  const accentLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);

  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const clockAngleRef = useRef<number>(0);

  const targetAccentColor = useMemo(() => {
    try {
      return new THREE.Color(accentColor || '#6366F1');
    } catch {
      return new THREE.Color('#6366F1');
    }
  }, [accentColor]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  useFrame((_, rawDelta) => {
    if (paused) return;
    const delta = Math.min(rawDelta, 0.05);
    clockAngleRef.current += delta;
    const t = clockAngleRef.current;

    const root = rootGroupRef.current;
    if (root) {
      const targetRotY = pointerRef.current.x * 0.34;
      const targetRotX = -pointerRef.current.y * 0.24;
      const targetPosX = pointerRef.current.x * 0.16;
      const targetPosY = pointerRef.current.y * 0.12 + Math.sin(t * 0.55) * 0.08;

      root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, 3.2, delta);
      root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRotX, 3.2, delta);
      root.position.x = THREE.MathUtils.damp(root.position.x, targetPosX, 2.8, delta);
      root.position.y = THREE.MathUtils.damp(root.position.y, targetPosY, 2.8, delta);
    }

    const core = coreMeshRef.current;
    if (core) {
      core.rotation.x += delta * 0.075;
      core.rotation.y += delta * 0.11;
      core.rotation.z = Math.sin(t * 0.22) * 0.18;
    }

    const outerBlade = outerBladeRef.current;
    if (outerBlade) {
      outerBlade.rotation.z -= delta * 0.095;
      outerBlade.rotation.x = 1.08 + Math.sin(t * 0.35) * 0.08;
    }

    const innerBlade = innerBladeRef.current;
    if (innerBlade) {
      innerBlade.rotation.z += delta * 0.13;
      innerBlade.rotation.y = -0.65 + Math.cos(t * 0.28) * 0.09;
    }

    if (accentLightRef.current) {
      accentLightRef.current.color.lerp(targetAccentColor, Math.min(1, delta * 3.5));
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetAccentColor, Math.min(1, delta * 2.5));
    }
  });

  return (
    <>
      <color attach="background" args={['#000000']} />

      {/* Subtle sculpted directional & accent lights */}
      <ambientLight intensity={0.14} color="#1e1b4b" />
      <directionalLight
        ref={rimLightRef}
        position={[-5.5, 4.5, 4]}
        intensity={2.4}
        color="#4F46E5"
      />
      <pointLight
        ref={accentLightRef}
        position={[4.5, -3.2, 3.8]}
        intensity={22}
        distance={18}
        decay={2}
        color="#818CF8"
      />
      <directionalLight position={[2.2, 5.5, 3.5]} intensity={1.35} color="#ffffff" />

      {/* Studio environment lightformers for razor-sharp obsidian-indigo specular reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#4F46E5"
          scale={[12, 3.4, 1]}
          position={[-5.5, 4.5, 4.2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#818CF8"
          scale={[11, 2.8, 1]}
          position={[6.2, -3.8, 3.6]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#ffffff"
          scale={[9, 0.42, 1]}
          position={[-2.2, 5.8, 5.2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#ffffff"
          scale={[7, 0.32, 1]}
          position={[5.4, 2.4, 4.8]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#3730A3"
          scale={8}
          position={[0, -5.5, 2.5]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#6366F1"
          scale={[10, 2.2, 1]}
          position={[0, 0, -6.5]}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* Sculptural obsidian centerpiece */}
      <group ref={rootGroupRef} position={[0.1, 0.05, 0]}>
        {/* Primary monumental twisted obsidian torus-knot */}
        <mesh
          ref={coreMeshRef}
          scale={[1.18, 1.05, 0.88]}
          rotation={[0.42, 0.25, 0.15]}
        >
          <torusKnotGeometry args={[2.35, 0.56, 320, 48, 2, 3]} />
          <meshPhysicalMaterial
            color="#06060b"
            roughness={0.08}
            metalness={0.92}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={0.25}
            iridescenceIOR={1.38}
            envMapIntensity={2.0}
          />
        </mesh>

        {/* Outer sculpted orbital obsidian blade */}
        <mesh ref={outerBladeRef} rotation={[1.08, 0.42, 0.2]}>
          <torusGeometry args={[3.45, 0.062, 24, 180]} />
          <meshPhysicalMaterial
            color="#06060b"
            roughness={0.06}
            metalness={0.95}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.3}
            envMapIntensity={2.3}
          />
        </mesh>

        {/* Inner counter-rotating orbital obsidian ribbon */}
        <mesh ref={innerBladeRef} rotation={[-0.85, -0.65, 0.55]}>
          <torusGeometry args={[2.88, 0.04, 24, 160]} />
          <meshPhysicalMaterial
            color="#070710"
            roughness={0.07}
            metalness={0.94}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.28}
            envMapIntensity={2.15}
          />
        </mesh>
      </group>
    </>
  );
}

export function SculptureCanvas({
  dimmed = false,
  accentColor,
  onContextLost,
}: SculptureCanvasProps) {
  const isDocumentHidden = useSyncExternalStore(
    subscribeDocumentVisibility,
    getDocumentHiddenSnapshot,
    getServerHiddenSnapshot
  );

  const cleanupContextListenerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupContextListenerRef.current?.();
      cleanupContextListenerRef.current = null;
    };
  }, []);

  const isPaused = dimmed || isDocumentHidden;

  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.75]}
      frameloop={isPaused ? 'demand' : 'always'}
      camera={{ position: [0, 0, 6.2], fov: 44, near: 0.1, far: 50 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.16,
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        const handleLost = (event: Event) => {
          event.preventDefault();
          onContextLost?.();
        };
        canvas.addEventListener('webglcontextlost', handleLost, false);
        cleanupContextListenerRef.current = () => {
          canvas.removeEventListener('webglcontextlost', handleLost, false);
        };
      }}
    >
      <ObsidianSculptureRig paused={isPaused} accentColor={accentColor} />
    </Canvas>
  );
}
