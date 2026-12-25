import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';
import { useReducedMotion, useWebGLAvailable } from '../hooks/usePerformance';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const PARTICLE_COUNT = 240;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;

    // Gentle vertical drift wrapped softly + subtle scroll parallax
    pos.y += sin(uTime * 0.25 + aPhase) * 0.35;
    pos.x += cos(uTime * 0.18 + aPhase * 1.3) * 0.28;
    pos.y = mod(pos.y + uScroll * 3.8 + 8.0, 16.0) - 8.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = clamp(-mvPosition.z, 2.0, 22.0);
    gl_PointSize = aScale * uPixelRatio * (46.0 / depth);
    vAlpha = (1.0 - smoothstep(5.0, 22.0, depth)) * (0.42 + 0.24 * sin(uTime * 1.1 + aPhase));
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacityScale;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float strength = 1.0 - smoothstep(0.04, 0.5, dist);
    strength = pow(max(strength, 0.0001), 1.65);
    gl_FragColor = vec4(vColor, strength * vAlpha * uOpacityScale);
  }
`;

function AmbientFieldScene({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRef.current = window.scrollY / maxScroll;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const scales = new Float32Array(PARTICLE_COUNT);
    const phases = new Float32Array(PARTICLE_COUNT);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    const cCyan = new THREE.Color('#22D3EE');
    const cEmerald = new THREE.Color('#10B981');
    const cIndigo = new THREE.Color('#818CF8');

    const rand = (s: number) => {
      const x = Math.sin(s * 91.3458 + 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (rand(i * 3 + 1) - 0.5) * 24;
      positions[i * 3 + 1] = (rand(i * 3 + 2) - 0.5) * 16;
      positions[i * 3 + 2] = -rand(i * 3 + 3) * 14 - 2;

      scales[i] = 0.55 + rand(i + 77) * 1.45;
      phases[i] = rand(i + 151) * Math.PI * 2;

      const pick = i % 5;
      const color = pick === 0 ? cIndigo : pick % 2 === 0 ? cEmerald : cCyan;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uOpacityScale: { value: isDark ? 0.65 : 0.35 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += dt;
      materialRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uScroll.value,
        scrollRef.current,
        0.05
      );
      materialRef.current.uniforms.uOpacityScale.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uOpacityScale.value,
        isDark ? 0.68 : 0.32,
        0.06
      );
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.06,
        0.03
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.04,
        0.03
      );
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </points>
    </group>
  );
}

export default function AmbientFieldCanvas() {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const webglAvailable = useWebGLAvailable();

  if (reducedMotion || !webglAvailable) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-[120px] dark:bg-[#22D3EE]/[0.06]" />
        <div className="absolute -right-32 top-[45%] h-[380px] w-[380px] rounded-full bg-emerald-400/10 blur-[120px] dark:bg-[#10B981]/[0.05]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle atmospheric CSS nebula orbs */}
      <div className="absolute -left-40 top-10 h-[480px] w-[480px] rounded-full bg-cyan-400/10 blur-[130px] dark:bg-[#22D3EE]/[0.06]" />
      <div className="absolute -right-40 top-[42%] h-[420px] w-[420px] rounded-full bg-emerald-400/10 blur-[130px] dark:bg-[#10B981]/[0.055]" />
      <div className="absolute bottom-0 left-[30%] h-[360px] w-[360px] rounded-full bg-indigo-400/10 blur-[130px] dark:bg-indigo-500/[0.045]" />

      <WebGLErrorBoundary fallback={null}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5], fov: 60 }}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: 'low-power',
          }}
        >
          <AmbientFieldScene isDark={theme === 'dark'} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
