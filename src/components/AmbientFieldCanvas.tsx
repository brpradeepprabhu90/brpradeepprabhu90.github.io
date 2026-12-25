import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';
import { useReducedMotion, useWebGLAvailable } from '../hooks/usePerformance';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const PARTICLE_COUNT = 260;

/* -------------------------------------------------------------------------- */
/* Subtle Liquid Aurora Background Shader                                     */
/* -------------------------------------------------------------------------- */

const auroraVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const auroraFragment = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 p = uv - 0.5;
    p.x += uPointer.x * 0.08;
    p.y += uPointer.y * 0.06;

    float wave1 = sin(p.x * 3.8 + uTime * 0.22 + sin(p.y * 2.7 - uTime * 0.16) * 1.4);
    float wave2 = cos(p.y * 4.2 - uTime * 0.19 + cos(p.x * 3.1 + uTime * 0.14) * 1.3);

    float bandA = exp(-abs(p.y - 0.18 * wave1) * 3.6) * (0.4 + 0.6 * smoothstep(0.0, 1.0, uv.x));
    float bandB = exp(-abs(p.x - 0.24 * wave2 + 0.18) * 3.2) * 0.65;
    float radial = 1.0 - smoothstep(0.05, 0.85, length(p - vec2(0.15, 0.1)));

    vec3 col = uColorA * bandA * 0.55 + uColorB * bandB * 0.45 + uColorC * radial * 0.28;
    float alpha = clamp((bandA * 0.45 + bandB * 0.35 + radial * 0.2) * uIntensity, 0.0, 0.55);

    gl_FragColor = vec4(col, alpha);
  }
`;

/* -------------------------------------------------------------------------- */
/* Depth-Parallax Particle Shader                                             */
/* -------------------------------------------------------------------------- */

const particleVertex = /* glsl */ `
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

    pos.y += sin(uTime * 0.24 + aPhase) * 0.38;
    pos.x += cos(uTime * 0.17 + aPhase * 1.3) * 0.3;
    pos.y = mod(pos.y + uScroll * 4.2 + 8.0, 16.0) - 8.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = clamp(-mvPosition.z, 2.0, 22.0);
    gl_PointSize = aScale * uPixelRatio * (48.0 / depth);
    vAlpha = (1.0 - smoothstep(5.0, 22.0, depth)) * (0.42 + 0.24 * sin(uTime * 1.1 + aPhase));
  }
`;

const particleFragment = /* glsl */ `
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
  const particleMatRef = useRef<THREE.ShaderMaterial>(null);
  const auroraMatRef = useRef<THREE.ShaderMaterial>(null);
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
      positions[i * 3] = (rand(i * 3 + 1) - 0.5) * 26;
      positions[i * 3 + 1] = (rand(i * 3 + 2) - 0.5) * 16;
      positions[i * 3 + 2] = -rand(i * 3 + 3) * 14 - 2;

      scales[i] = 0.5 + rand(i + 77) * 1.4;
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

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uOpacityScale: { value: isDark ? 0.62 : 0.28 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const auroraUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color('#22D3EE') },
      uColorB: { value: new THREE.Color('#10B981') },
      uColorC: { value: new THREE.Color('#6366F1') },
      uIntensity: { value: isDark ? 0.26 : 0.12 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (auroraMatRef.current) {
      auroraMatRef.current.uniforms.uTime.value += dt;
      auroraMatRef.current.uniforms.uPointer.value.lerp(state.pointer, 0.03);
      auroraMatRef.current.uniforms.uIntensity.value = THREE.MathUtils.lerp(
        auroraMatRef.current.uniforms.uIntensity.value,
        isDark ? 0.26 : 0.1,
        0.05
      );
    }

    if (particleMatRef.current) {
      particleMatRef.current.uniforms.uTime.value += dt;
      particleMatRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        particleMatRef.current.uniforms.uScroll.value,
        scrollRef.current,
        0.05
      );
      particleMatRef.current.uniforms.uOpacityScale.value = THREE.MathUtils.lerp(
        particleMatRef.current.uniforms.uOpacityScale.value,
        isDark ? 0.62 : 0.26,
        0.06
      );
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.05,
        0.03
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.035,
        0.03
      );
    }
  });

  return (
    <>
      {/* Silky full-backdrop liquid aurora shader plane */}
      <mesh position={[0, 0, -10]}>
        <planeGeometry args={[38, 22, 1, 1]} />
        <shaderMaterial
          ref={auroraMatRef}
          vertexShader={auroraVertex}
          fragmentShader={auroraFragment}
          uniforms={auroraUniforms}
          transparent
          depthWrite={false}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </mesh>

      <group ref={groupRef}>
        <points geometry={geometry}>
          <shaderMaterial
            ref={particleMatRef}
            vertexShader={particleVertex}
            fragmentShader={particleFragment}
            uniforms={particleUniforms}
            transparent
            depthWrite={false}
            blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          />
        </points>
      </group>
    </>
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
