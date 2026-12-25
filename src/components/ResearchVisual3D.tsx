import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';
import {
  useInViewport,
  useReducedMotion,
  useWebGLAvailable,
} from '../hooks/usePerformance';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

/* -------------------------------------------------------------------------- */
/* 1. Dual-Parent Acoustic Wave Shader (Speech AI / AAC Paper)                */
/* -------------------------------------------------------------------------- */

const waveVertexShader = /* glsl */ `
  uniform float uTime;
  varying float vHeight;
  varying float vX;

  void main() {
    vec3 pos = position;
    float w1 = sin(pos.x * 2.2 + uTime * 1.9) * cos(pos.y * 1.4 - uTime * 1.1) * 0.42;
    float w2 = sin(pos.x * 4.5 - uTime * 2.7 + pos.y * 2.0) * 0.16;
    pos.z += w1 + w2;
    vHeight = pos.z;
    vX = (pos.x + 3.0) / 6.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const waveFragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vHeight;
  varying float vX;

  void main() {
    vec3 col = mix(uColorA, uColorB, clamp(vX, 0.0, 1.0));
    float glow = clamp(0.45 + vHeight * 0.85, 0.25, 1.0);
    gl_FragColor = vec4(col, glow * 0.9);
  }
`;

function AcousticWaveScene({ isDark, reducedMotion }: { isDark: boolean; reducedMotion: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(isDark ? '#22D3EE' : '#0891B2') },
      uColorB: { value: new THREE.Color(isDark ? '#10B981' : '#059669') },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (matRef.current && !reducedMotion) {
      matRef.current.uniforms.uTime.value += dt;
      matRef.current.uniforms.uColorA.value.set(isDark ? '#22D3EE' : '#0891B2');
      matRef.current.uniforms.uColorB.value.set(isDark ? '#10B981' : '#059669');
    }
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.06;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-1.08, 0, 0]} position={[0, -0.1, 0]}>
      <planeGeometry args={[6.4, 3.2, 48, 24]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={waveVertexShader}
        fragmentShader={waveFragmentShader}
        uniforms={uniforms}
        wireframe
        transparent
      />
    </mesh>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Precision Neuro-Nutritional Data Manifold (Health AI Paper)             */
/* -------------------------------------------------------------------------- */

function DataManifoldScene({ isDark, reducedMotion }: { isDark: boolean; reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const barsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);
  const cCyan = useMemo(() => new THREE.Color('#22D3EE'), []);
  const cEmerald = useMemo(() => new THREE.Color('#10B981'), []);
  const cIndigo = useMemo(() => new THREE.Color('#818CF8'), []);
  const gridSize = 10;
  const total = gridSize * gridSize;

  useFrame((state) => {
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    if (barsRef.current) {
      for (let x = 0; x < gridSize; x++) {
        for (let z = 0; z < gridSize; z++) {
          const i = x * gridSize + z;
          const nx = (x - gridSize / 2 + 0.5) * 0.42;
          const nz = (z - gridSize / 2 + 0.5) * 0.42;
          const dist = Math.sqrt(nx * nx + nz * nz);
          const wave = Math.sin(dist * 2.2 - t * 1.8) * 0.5 + 0.5;
          const h = 0.32 + Math.max(0.08, wave * 0.95 + Math.cos(nx * 2.1 + t) * 0.16);

          dummy.position.set(nx, h * 0.5 - 0.55, nz);
          dummy.scale.set(1, h, 1);
          dummy.updateMatrix();
          barsRef.current.setMatrixAt(i, dummy.matrix);

          // Gradient color map across height (emerald -> cyan -> indigo)
          const mixT = Math.min(1, Math.max(0, (h - 0.32) / 1.05));
          if (mixT < 0.5) {
            tmpColor.copy(cEmerald).lerp(cCyan, mixT * 2);
          } else {
            tmpColor.copy(cCyan).lerp(cIndigo, (mixT - 0.5) * 2);
          }
          if (!isDark) tmpColor.multiplyScalar(0.76);
          barsRef.current.setColorAt(i, tmpColor);
        }
      }
      barsRef.current.instanceMatrix.needsUpdate = true;
      if (barsRef.current.instanceColor) {
        barsRef.current.instanceColor.needsUpdate = true;
      }
    }

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = t * 0.22 + state.pointer.x * 0.25;
    }
  });

  const cyanCol = isDark ? '#22D3EE' : '#0891B2';
  const emeraldCol = isDark ? '#10B981' : '#059669';

  return (
    <>
      <ambientLight intensity={0.85} />
      <pointLight position={[4, 5, 4]} intensity={1.6} color={cyanCol} />
      <pointLight position={[-4, 3, -3]} intensity={1.3} color={emeraldCol} />
      <group ref={groupRef} rotation={[0.42, 0.55, 0]}>
        <instancedMesh ref={barsRef} args={[undefined, undefined, total]}>
          <boxGeometry args={[0.24, 1, 0.24]} />
          <meshStandardMaterial
            roughness={0.22}
            metalness={0.5}
            transparent
            opacity={0.9}
          />
        </instancedMesh>
      </group>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Public Wrapper Component                                                   */
/* -------------------------------------------------------------------------- */

interface ResearchVisual3DProps {
  category: 'Speech AI' | 'Health AI' | 'Systems & ML';
  heightClass?: string;
}

export default function ResearchVisual3D({
  category,
  heightClass = 'h-44 sm:h-52',
}: ResearchVisual3DProps) {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const webglAvailable = useWebGLAvailable();
  const { ref, inView } = useInViewport<HTMLDivElement>('160px');

  const isSpeech = category === 'Speech AI';

  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-100 via-cyan-50/40 to-emerald-50/40 dark:border-[#1F2937] dark:from-[#0B0F19] dark:via-[#0E1826] dark:to-[#0A1717] ${heightClass}`}
    >
      <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-slate-200/80 bg-white/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-700 backdrop-blur-md dark:border-[#1F2937] dark:bg-[#111827]/80 dark:text-[#22D3EE]">
        {isSpeech ? 'Harmonic Wave Field' : 'Temporal Manifold'}
      </div>

      {webglAvailable && inView ? (
        <WebGLErrorBoundary fallback={null}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.4, isSpeech ? 3.5 : 4.4], fov: 44 }}
            gl={{ antialias: true, alpha: true }}
            frameloop={reducedMotion ? 'demand' : 'always'}
          >
            {isSpeech ? (
              <AcousticWaveScene
                isDark={theme === 'dark'}
                reducedMotion={reducedMotion}
              />
            ) : (
              <DataManifoldScene
                isDark={theme === 'dark'}
                reducedMotion={reducedMotion}
              />
            )}
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <div className="h-full w-full bg-grid-pattern opacity-60" />
      )}
    </div>
  );
}
