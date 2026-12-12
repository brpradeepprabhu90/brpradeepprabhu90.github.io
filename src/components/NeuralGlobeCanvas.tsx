import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

/* -------------------------------------------------------------------------- */
/* Error Boundary & Fallback SVG                                              */
/* -------------------------------------------------------------------------- */

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to the static radial-glow SVG visualization
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function NeuralGlobeFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl"
      aria-label="Stylized neural and cloud architecture node sphere"
    >
      {/* Radial ambient glow */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-[#22D3EE]/20" />
      <div className="pointer-events-none absolute h-56 w-56 translate-x-10 translate-y-8 rounded-full bg-emerald-400/15 blur-3xl dark:bg-[#10B981]/20" />

      <svg
        viewBox="0 0 360 360"
        className="relative z-10 h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#10B981" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0B0F19" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="180" cy="180" r="145" fill="url(#coreGlow)" />
        <ellipse
          cx="180"
          cy="180"
          rx="145"
          ry="52"
          stroke="#22D3EE"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          transform="rotate(-22 180 180)"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="132"
          ry="46"
          stroke="#10B981"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          transform="rotate(32 180 180)"
        />
        <circle
          cx="180"
          cy="180"
          r="98"
          stroke="#22D3EE"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="180"
          cy="180"
          r="64"
          stroke="#10B981"
          strokeOpacity="0.3"
          strokeWidth="1"
        />

        {/* Interconnected neural nodes */}
        <g stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="1">
          <line x1="120" y1="125" x2="180" y2="95" />
          <line x1="180" y1="95" x2="245" y2="132" />
          <line x1="120" y1="125" x2="168" y2="180" />
          <line x1="245" y1="132" x2="168" y2="180" />
          <line x1="168" y1="180" x2="232" y2="228" />
          <line x1="168" y1="180" x2="115" y2="225" />
          <line x1="115" y1="225" x2="185" y2="262" />
          <line x1="232" y1="228" x2="185" y2="262" />
          <line x1="120" y1="125" x2="115" y2="225" />
          <line x1="245" y1="132" x2="232" y2="228" />
        </g>

        {[
          { cx: 120, cy: 125, r: 5, fill: '#22D3EE' },
          { cx: 180, cy: 95, r: 6, fill: '#10B981' },
          { cx: 245, cy: 132, r: 5, fill: '#22D3EE' },
          { cx: 168, cy: 180, r: 7, fill: '#22D3EE' },
          { cx: 232, cy: 228, r: 5.5, fill: '#10B981' },
          { cx: 115, cy: 225, r: 5, fill: '#22D3EE' },
          { cx: 185, cy: 262, r: 5.5, fill: '#10B981' },
        ].map((node, i) => (
          <circle key={i} cx={node.cx} cy={node.cy} r={node.r} fill={node.fill} />
        ))}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Procedural 3D Neural & Cloud Node Sphere                                   */
/* -------------------------------------------------------------------------- */

interface SceneProps {
  reducedMotion: boolean;
  isDark: boolean;
}

const NODE_COUNT = 135;
const SPHERE_RADIUS = 1.85;
const CONNECTION_DISTANCE = 0.88;

function NeuralGlobeScene({ reducedMotion, isDark }: SceneProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const cyanMeshRef = useRef<THREE.InstancedMesh>(null);
  const emeraldMeshRef = useRef<THREE.InstancedMesh>(null);

  // Generate Fibonacci-distributed spherical nodes with slight organic jitter
  const { cyanPositions, emeraldPositions, lineGeometry } = useMemo(() => {
    const allPoints: THREE.Vector3[] = [];
    const cyanPts: THREE.Vector3[] = [];
    const emeraldPts: THREE.Vector3[] = [];

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    // Deterministic pseudo-random helper so renders are consistent
    const pseudoRandom = (seed: number) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      // Place ~75% on outer shell, ~25% in inner neural core
      const shellFactor = i % 4 === 0 ? 0.58 + pseudoRandom(i) * 0.28 : 0.94 + pseudoRandom(i + 17) * 0.12;
      const r = SPHERE_RADIUS * shellFactor;

      const x = Math.cos(theta) * radiusAtY * r;
      const z = Math.sin(theta) * radiusAtY * r;
      const pos = new THREE.Vector3(x, y * r, z);

      allPoints.push(pos);
      if (i % 3 === 0) {
        emeraldPts.push(pos);
      } else {
        cyanPts.push(pos);
      }
    }

    // Build geometric neural connections between nearby nodes
    const linePositions: number[] = [];
    for (let i = 0; i < allPoints.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < allPoints.length; j++) {
        const dist = allPoints[i].distanceTo(allPoints[j]);
        if (dist < CONNECTION_DISTANCE && connections < 4) {
          linePositions.push(
            allPoints[i].x,
            allPoints[i].y,
            allPoints[i].z,
            allPoints[j].x,
            allPoints[j].y,
            allPoints[j].z
          );
          connections++;
        }
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePositions, 3)
    );

    return {
      cyanPositions: cyanPts,
      emeraldPositions: emeraldPts,
      lineGeometry: geometry,
    };
  }, []);

  // Populate instanced mesh matrices once
  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (cyanMeshRef.current) {
      cyanPositions.forEach((pos, idx) => {
        dummy.position.copy(pos);
        const scale = 0.75 + (idx % 4) * 0.16;
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        cyanMeshRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      cyanMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (emeraldMeshRef.current) {
      emeraldPositions.forEach((pos, idx) => {
        dummy.position.copy(pos);
        const scale = 0.8 + (idx % 3) * 0.18;
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        emeraldMeshRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      emeraldMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [cyanPositions, emeraldPositions]);

  // Clean up procedural geometry on unmount
  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  // Animate strictly via refs inside useFrame (never React setState)
  useFrame((state, delta) => {
    if (reducedMotion || !rootGroupRef.current) return;

    const clampedDelta = Math.min(delta, 0.05);

    // Smooth idle rotation + subtle pointer parallax
    rootGroupRef.current.rotation.y += clampedDelta * 0.14;
    const targetRotX = state.pointer.y * 0.24;
    const targetRotZ = -state.pointer.x * 0.16;

    rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      rootGroupRef.current.rotation.x,
      targetRotX,
      0.04
    );
    rootGroupRef.current.rotation.z = THREE.MathUtils.lerp(
      rootGroupRef.current.rotation.z,
      targetRotZ,
      0.04
    );

    if (ringARef.current) {
      ringARef.current.rotation.z += clampedDelta * 0.12;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= clampedDelta * 0.09;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x += clampedDelta * 0.07;
    }
  });

  const cyanColor = isDark ? '#22D3EE' : '#0891B2';
  const emeraldColor = isDark ? '#10B981' : '#059669';
  const lineColor = isDark ? '#22D3EE' : '#0E7490';

  return (
    <>
      <ambientLight intensity={isDark ? 0.65 : 0.9} />
      <pointLight position={[5, 5, 5]} intensity={1.4} color={cyanColor} />
      <pointLight position={[-5, -4, -3]} intensity={1.0} color={emeraldColor} />

      <group ref={rootGroupRef}>
        {/* Subtle inner wireframe geodesic core */}
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshBasicMaterial
            color={cyanColor}
            wireframe
            transparent
            opacity={isDark ? 0.11 : 0.14}
          />
        </mesh>

        {/* Fine geometric neural connections */}
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial
            color={lineColor}
            transparent
            opacity={isDark ? 0.22 : 0.26}
          />
        </lineSegments>

        {/* Instanced Cyan Nodes */}
        <instancedMesh
          ref={cyanMeshRef}
          args={[undefined, undefined, cyanPositions.length]}
        >
          <sphereGeometry args={[0.046, 12, 12]} />
          <meshStandardMaterial
            color={cyanColor}
            emissive={cyanColor}
            emissiveIntensity={isDark ? 0.9 : 0.45}
            roughness={0.25}
            metalness={0.2}
          />
        </instancedMesh>

        {/* Instanced Emerald Nodes */}
        <instancedMesh
          ref={emeraldMeshRef}
          args={[undefined, undefined, emeraldPositions.length]}
        >
          <sphereGeometry args={[0.052, 12, 12]} />
          <meshStandardMaterial
            color={emeraldColor}
            emissive={emeraldColor}
            emissiveIntensity={isDark ? 0.95 : 0.45}
            roughness={0.25}
            metalness={0.2}
          />
        </instancedMesh>

        {/* Slow Orbital Cloud / Kubernetes Rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[2.38, 0.008, 12, 96]} />
          <meshBasicMaterial
            color={cyanColor}
            transparent
            opacity={isDark ? 0.42 : 0.45}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.5, 0.4]}>
          <torusGeometry args={[2.62, 0.007, 12, 96]} />
          <meshBasicMaterial
            color={emeraldColor}
            transparent
            opacity={isDark ? 0.34 : 0.38}
          />
        </mesh>

        <mesh ref={ringCRef} rotation={[0.45, Math.PI / 2.2, 0.2]}>
          <torusGeometry args={[2.12, 0.006, 10, 84]} />
          <meshBasicMaterial
            color={cyanColor}
            transparent
            opacity={isDark ? 0.2 : 0.24}
          />
        </mesh>
      </group>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Public Component Wrapper                                                   */
/* -------------------------------------------------------------------------- */

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export default function NeuralGlobeCanvas() {
  const { theme } = useTheme();
  const [webglAvailable, setWebglAvailable] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    setWebglAvailable(detectWebGLSupport());

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="relative h-[340px] w-full sm:h-[420px] lg:h-[500px]">
      {/* Subtle ambient glow behind the 3D sphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 m-auto h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl dark:bg-[#22D3EE]/15 sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-12 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl dark:bg-[#10B981]/15"
      />

      {!webglAvailable ? (
        <NeuralGlobeFallback />
      ) : (
        <CanvasErrorBoundary fallback={<NeuralGlobeFallback />}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 6.2], fov: 42 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            frameloop={reducedMotion ? 'demand' : 'always'}
            aria-label="Interactive 3D neural and cloud node sphere"
          >
            <NeuralGlobeScene
              reducedMotion={reducedMotion}
              isDark={theme === 'dark'}
            />
          </Canvas>
        </CanvasErrorBoundary>
      )}

      {/* Subtle technical HUD caption */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 font-mono text-[11px] text-slate-600 backdrop-blur-md dark:border-[#1F2937] dark:bg-[#111827]/80 dark:text-[#94A3B8]">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]" />
        CLOUD ARCHITECTURE × APPLIED AI
      </div>
    </div>
  );
}
