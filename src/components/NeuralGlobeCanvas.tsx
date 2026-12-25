import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { AudioWaveform, Cloud, Network, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../context/SoundContext';
import { useReducedMotion, useWebGLAvailable } from '../hooks/usePerformance';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

export type GlobeMode = 'neural' | 'cloud' | 'voice';

interface NeuralGlobeCanvasProps {
  mode?: GlobeMode;
  onModeChange?: (mode: GlobeMode) => void;
}

/* -------------------------------------------------------------------------- */
/* Custom GLSL Shaders for the Morphing Plasma Core                           */
/* -------------------------------------------------------------------------- */

const coreVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform float uVoiceFactor;
  uniform float uCloudFactor;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  float harmonic(vec3 p, float t) {
    float n = sin(p.x * 3.1 + t * 1.4) * cos(p.y * 2.7 - t * 1.1) * sin(p.z * 3.3 + t * 0.9);
    float n2 = cos(p.x * 5.2 - t * 1.8) * sin(p.y * 4.8 + t * 1.5) * 0.35;
    return (n + n2);
  }

  void main() {
    float h = harmonic(position, uTime);
    float voiceWave = sin(position.x * 7.5 + uTime * 3.2) * cos(position.z * 4.0 - uTime * 2.1) * 0.14;
    float cloudFacet = sin(position.y * 6.0) * 0.04;

    float disp = mix(h * 0.11, voiceWave, uVoiceFactor);
    disp = mix(disp, cloudFacet, uCloudFactor);
    disp += sin(uPulse * 3.14159) * 0.14;

    vDisplacement = disp;
    vec3 newPos = position + normal * disp;

    vec4 mvPos = modelViewMatrix * vec4(newPos, 1.0);
    vViewPosition = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const coreFragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uTime;
  uniform float uPulse;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float ndotv = max(dot(normalize(vNormal), viewDir), 0.0);
    float fresnel = pow(max(1.0 - ndotv, 0.001), 2.4);

    float mixVal = clamp(vDisplacement * 3.5 + 0.5 + sin(uTime * 0.6) * 0.12, 0.0, 1.0);
    vec3 baseCol = mix(uColorA, uColorB, mixVal);
    vec3 finalCol = mix(baseCol, uColorC, fresnel * 0.72);
    finalCol += uColorA * (uPulse * 0.35 + fresnel * 0.55);

    float alpha = (0.16 + fresnel * 0.68 + uPulse * 0.15) * uOpacity;
    gl_FragColor = vec4(finalCol, clamp(alpha, 0.0, 0.92));
  }
`;

/* -------------------------------------------------------------------------- */
/* Fallback SVG (WebGL unavailable)                                           */
/* -------------------------------------------------------------------------- */

function NeuralGlobeFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl"
      aria-label="Stylized neural and cloud architecture node sphere"
    >
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-[#22D3EE]/20" />
      <div className="pointer-events-none absolute h-56 w-56 translate-x-10 translate-y-8 rounded-full bg-emerald-400/15 blur-3xl dark:bg-[#10B981]/20" />
      <svg
        viewBox="0 0 360 360"
        className="relative z-10 h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96"
        fill="none"
      >
        <defs>
          <radialGradient id="coreGlowFallback" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#10B981" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0B0F19" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="180" r="145" fill="url(#coreGlowFallback)" />
        <ellipse
          cx="180"
          cy="180"
          rx="145"
          ry="52"
          stroke="#22D3EE"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          transform="rotate(-22 180 180)"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="132"
          ry="46"
          stroke="#10B981"
          strokeOpacity="0.38"
          strokeWidth="1.2"
          transform="rotate(32 180 180)"
        />
        <circle
          cx="180"
          cy="180"
          r="95"
          stroke="#22D3EE"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <g stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1.1">
          <line x1="120" y1="125" x2="180" y2="95" />
          <line x1="180" y1="95" x2="245" y2="132" />
          <line x1="120" y1="125" x2="168" y2="180" />
          <line x1="245" y1="132" x2="168" y2="180" />
          <line x1="168" y1="180" x2="232" y2="228" />
          <line x1="168" y1="180" x2="115" y2="225" />
          <line x1="115" y1="225" x2="185" y2="262" />
          <line x1="232" y1="228" x2="185" y2="262" />
        </g>
        {[
          { cx: 120, cy: 125, r: 5, fill: '#22D3EE' },
          { cx: 180, cy: 95, r: 6, fill: '#10B981' },
          { cx: 245, cy: 132, r: 5, fill: '#22D3EE' },
          { cx: 168, cy: 180, r: 8, fill: '#22D3EE' },
          { cx: 232, cy: 228, r: 5.5, fill: '#10B981' },
          { cx: 115, cy: 225, r: 5, fill: '#22D3EE' },
          { cx: 185, cy: 262, r: 5.5, fill: '#10B981' },
        ].map((n, i) => (
          <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill={n.fill} />
        ))}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene Constants & Helpers                                                  */
/* -------------------------------------------------------------------------- */

const NODE_COUNT = 156;
const PULSE_COUNT = 64;
const CLOUD_POD_COUNT = 12;
const SPHERE_RADIUS = 1.9;
const CONNECTION_DISTANCE = 0.88;

interface EdgePair {
  a: number;
  b: number;
}

interface SceneProps {
  mode: GlobeMode;
  pulseTrigger: number;
  reducedMotion: boolean;
  isDark: boolean;
}

function NeuralObservatoryScene({
  mode,
  pulseTrigger,
  reducedMotion,
  isDark,
}: SceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreMatRef = useRef<THREE.ShaderMaterial>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const podsGroupRef = useRef<THREE.Group>(null);
  const waveGroupRef = useRef<THREE.Group>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const lineGeoRef = useRef<THREE.BufferGeometry>(null);

  // Ref-based animation state (zero React state updates inside useFrame)
  const pulseEnergyRef = useRef(0);
  const lastPulseTriggerRef = useRef(pulseTrigger);
  const voiceMixRef = useRef(mode === 'voice' ? 1 : 0);
  const cloudMixRef = useRef(mode === 'cloud' ? 1 : 0);
  const timeRef = useRef(0);

  // Reusable math objects to avoid GC pressure in useFrame
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpVec = useMemo(() => new THREE.Vector3(), []);
  const tmpA = useMemo(() => new THREE.Vector3(), []);
  const tmpB = useMemo(() => new THREE.Vector3(), []);

  // Precompute 3 morph targets for all 156 nodes + graph edges + pulse speeds
  const {
    neuralTargets,
    cloudTargets,
    voiceTargets,
    currentPositions,
    nodeColors,
    edges,
    pulseSeeds,
    waveTubeA,
    waveTubeB,
    linePositionsArray,
  } = useMemo(() => {
    const neural: THREE.Vector3[] = [];
    const cloud: THREE.Vector3[] = [];
    const voice: THREE.Vector3[] = [];
    const current: THREE.Vector3[] = [];
    const colors: THREE.Color[] = [];

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const rand = (s: number) => {
      const x = Math.sin(s * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    const cCyan = new THREE.Color('#22D3EE');
    const cEmerald = new THREE.Color('#10B981');
    const cIndigo = new THREE.Color('#818CF8');

    for (let i = 0; i < NODE_COUNT; i++) {
      // 1) NEURAL target: Fibonacci outer shell + inner synaptic core
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const radAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const shell = i % 4 === 0 ? 0.68 + rand(i) * 0.2 : 0.96 + rand(i + 17) * 0.1;
      const r = SPHERE_RADIUS * shell;
      const nPos = new THREE.Vector3(
        Math.cos(theta) * radAtY * r,
        y * r,
        Math.sin(theta) * radAtY * r
      );
      neural.push(nPos);
      current.push(nPos.clone());

      // 2) CLOUD target: 3 structured horizontal cluster rings (Control / Worker / Edge)
      const tier = i % 3;
      const ringIndex = Math.floor(i / 3);
      const countPerTier = NODE_COUNT / 3;
      const ringAngle = (ringIndex / countPerTier) * Math.PI * 2;
      const ringRadius = tier === 0 ? 1.25 : tier === 1 ? 1.88 : 2.38;
      const tierY = tier === 0 ? 0.92 : tier === 1 ? 0 : -0.92;
      const waveOffset = Math.sin(ringAngle * 6) * 0.11;
      cloud.push(
        new THREE.Vector3(
          Math.cos(ringAngle) * ringRadius,
          tierY + waveOffset,
          Math.sin(ringAngle) * ringRadius
        )
      );

      // 3) VOICE target: Dual-parent converging harmonic ribbon waves
      const strand = i % 2; // 0 = maternal cyan, 1 = paternal emerald
      const t = (i / (NODE_COUNT - 1)) * 2 - 1; // -1 to 1
      const xW = t * 2.55;
      const phase = t * Math.PI * 2.6 + strand * Math.PI;
      const env = Math.cos(t * Math.PI * 0.45);
      const yW = Math.sin(phase) * 1.15 * env + (strand === 0 ? 0.18 : -0.18) * env;
      const zW = Math.cos(phase * 0.85) * 0.85 * env;
      voice.push(new THREE.Vector3(xW, yW, zW));

      // Node color assignment
      if (i % 7 === 0) colors.push(cIndigo);
      else if (i % 2 === 0) colors.push(cCyan);
      else colors.push(cEmerald);
    }

    // Build synaptic edge pairs based on neural proximity
    const edgeList: EdgePair[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      let deg = 0;
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (neural[i].distanceTo(neural[j]) < CONNECTION_DISTANCE && deg < 4) {
          edgeList.push({ a: i, b: j });
          deg++;
        }
      }
    }

    // Build traveling photon pulse parameters
    const seeds = Array.from({ length: PULSE_COUNT }, (_, idx) => ({
      edgeIndex: idx % edgeList.length,
      offset: rand(idx + 31),
      speed: 0.25 + rand(idx + 97) * 0.42,
      reverse: idx % 2 === 0,
    }));

    // Build two smooth harmonic voice wave ribbons (shown prominently in 'voice' mode)
    const makeWaveTube = (phaseShift: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 64; i++) {
        const t = (i / 64) * 2 - 1;
        const env = Math.cos(t * Math.PI * 0.46);
        pts.push(
          new THREE.Vector3(
            t * 2.65,
            Math.sin(t * Math.PI * 2.6 + phaseShift) * 1.18 * env,
            Math.cos(t * Math.PI * 2.2 + phaseShift) * 0.72 * env
          )
        );
      }
      return new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(pts),
        80,
        0.022,
        8,
        false
      );
    };

    const lineArray = new Float32Array(edgeList.length * 6);

    return {
      neuralTargets: neural,
      cloudTargets: cloud,
      voiceTargets: voice,
      currentPositions: current,
      nodeColors: colors,
      edges: edgeList,
      pulseSeeds: seeds,
      waveTubeA: makeWaveTube(0),
      waveTubeB: makeWaveTube(Math.PI),
      linePositionsArray: lineArray,
    };
  }, []);

  // Apply per-instance node colors once
  useEffect(() => {
    if (!nodesRef.current) return;
    nodeColors.forEach((col, i) => {
      const adjusted = isDark ? col : col.clone().multiplyScalar(0.72);
      nodesRef.current!.setColorAt(i, adjusted);
    });
    if (nodesRef.current.instanceColor) {
      nodesRef.current.instanceColor.needsUpdate = true;
    }
  }, [nodeColors, isDark]);

  // Clean up procedural tube geometries
  useEffect(() => {
    return () => {
      waveTubeA.dispose();
      waveTubeB.dispose();
    };
  }, [waveTubeA, waveTubeB]);

  // Shader uniforms
  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uVoiceFactor: { value: 0 },
      uCloudFactor: { value: 0 },
      uColorA: { value: new THREE.Color(isDark ? '#22D3EE' : '#0891B2') },
      uColorB: { value: new THREE.Color(isDark ? '#10B981' : '#059669') },
      uColorC: { value: new THREE.Color(isDark ? '#818CF8' : '#4F46E5') },
      uOpacity: { value: isDark ? 0.92 : 0.72 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // Sync theme colors
  useEffect(() => {
    if (!coreMatRef.current) return;
    coreMatRef.current.uniforms.uColorA.value.set(isDark ? '#22D3EE' : '#0891B2');
    coreMatRef.current.uniforms.uColorB.value.set(isDark ? '#10B981' : '#059669');
    coreMatRef.current.uniforms.uColorC.value.set(isDark ? '#818CF8' : '#4F46E5');
    coreMatRef.current.uniforms.uOpacity.value = isDark ? 0.92 : 0.72;
  }, [isDark]);

  // Trigger pulse when click counter increments
  useEffect(() => {
    if (pulseTrigger !== lastPulseTriggerRef.current) {
      lastPulseTriggerRef.current = pulseTrigger;
      pulseEnergyRef.current = 1.0;
    }
  }, [pulseTrigger]);

  // Precomputed Kubernetes pod ring transforms
  const cloudPods = useMemo(() => {
    return Array.from({ length: CLOUD_POD_COUNT }, (_, i) => {
      const a = (i / CLOUD_POD_COUNT) * Math.PI * 2;
      const r = i % 2 === 0 ? 2.48 : 1.56;
      const y = i % 2 === 0 ? Math.sin(a * 3) * 0.45 : Math.cos(a * 2) * 0.38;
      return { angle: a, radius: r, y, scale: i % 2 === 0 ? 0.14 : 0.11 };
    });
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reducedMotion) {
      timeRef.current += dt;
    }
    const t = timeRef.current;

    // Smooth decay of click shockwave
    pulseEnergyRef.current = Math.max(0, pulseEnergyRef.current - dt * 1.15);
    const pulse = pulseEnergyRef.current;

    // Smooth mode blend weights
    const targetVoice = mode === 'voice' ? 1 : 0;
    const targetCloud = mode === 'cloud' ? 1 : 0;
    voiceMixRef.current = THREE.MathUtils.lerp(voiceMixRef.current, targetVoice, 0.06);
    cloudMixRef.current = THREE.MathUtils.lerp(cloudMixRef.current, targetCloud, 0.06);

    // Update shader core uniforms
    if (coreMatRef.current) {
      coreMatRef.current.uniforms.uTime.value = t;
      coreMatRef.current.uniforms.uPulse.value = pulse;
      coreMatRef.current.uniforms.uVoiceFactor.value = voiceMixRef.current;
      coreMatRef.current.uniforms.uCloudFactor.value = cloudMixRef.current;
    }

    // Whole assembly idle rotation + pointer parallax
    if (rootRef.current && !reducedMotion) {
      const rotSpeed = mode === 'cloud' ? 0.19 : mode === 'voice' ? 0.11 : 0.14;
      rootRef.current.rotation.y += dt * rotSpeed;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        state.pointer.y * 0.28,
        0.045
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        -state.pointer.x * 0.18,
        0.045
      );
    }

    // Morph all 156 instanced nodes smoothly toward active target shape
    if (nodesRef.current) {
      const targets =
        mode === 'cloud'
          ? cloudTargets
          : mode === 'voice'
          ? voiceTargets
          : neuralTargets;

      for (let i = 0; i < NODE_COUNT; i++) {
        const cur = currentPositions[i];
        cur.lerp(targets[i], 0.065);

        // Apply subtle breathing + click shockwave ripple
        tmpVec.copy(cur);
        if (!reducedMotion) {
          if (mode === 'voice') {
            tmpVec.y += Math.sin(t * 2.8 + cur.x * 1.9) * 0.08;
          } else {
            const breathe = 1 + Math.sin(t * 1.4 + i * 0.35) * 0.025;
            tmpVec.multiplyScalar(breathe);
          }
          if (pulse > 0.01) {
            tmpVec.multiplyScalar(1 + Math.sin(pulse * Math.PI) * 0.18);
          }
        }

        dummy.position.copy(tmpVec);
        const s = (0.72 + (i % 4) * 0.18) * (1 + pulse * 0.35);
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        nodesRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodesRef.current.instanceMatrix.needsUpdate = true;
    }

    // Update dynamic connecting edge lines in lockstep with morphed nodes
    if (lineGeoRef.current) {
      const posAttr = lineGeoRef.current.getAttribute('position') as THREE.BufferAttribute;
      for (let e = 0; e < edges.length; e++) {
        const { a, b } = edges[e];
        const pA = currentPositions[a];
        const pB = currentPositions[b];
        const offset = e * 6;
        linePositionsArray[offset] = pA.x;
        linePositionsArray[offset + 1] = pA.y;
        linePositionsArray[offset + 2] = pA.z;
        linePositionsArray[offset + 3] = pB.x;
        linePositionsArray[offset + 4] = pB.y;
        linePositionsArray[offset + 5] = pB.z;
      }
      posAttr.needsUpdate = true;
    }

    // Animate traveling photon signal pulses along real edges
    if (pulsesRef.current && !reducedMotion) {
      for (let p = 0; p < PULSE_COUNT; p++) {
        const seed = pulseSeeds[p];
        const edge = edges[seed.edgeIndex];
        const raw = (t * seed.speed + seed.offset) % 1;
        const frac = seed.reverse ? 1 - raw : raw;

        tmpA.copy(currentPositions[edge.a]);
        tmpB.copy(currentPositions[edge.b]);
        tmpVec.lerpVectors(tmpA, tmpB, frac);

        dummy.position.copy(tmpVec);
        const fade = Math.sin(raw * Math.PI);
        const size = (0.55 + fade * 0.9) * (1 + pulse * 0.5);
        dummy.scale.setScalar(size);
        dummy.updateMatrix();
        pulsesRef.current.setMatrixAt(p, dummy.matrix);
      }
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }

    // Smoothly scale Kubernetes pods group in/out
    if (podsGroupRef.current) {
      const podScale = THREE.MathUtils.lerp(
        podsGroupRef.current.scale.x,
        mode === 'cloud' ? 1 : 0.001,
        0.08
      );
      podsGroupRef.current.scale.setScalar(podScale);
      podsGroupRef.current.visible = podScale > 0.02;
      if (!reducedMotion) {
        podsGroupRef.current.rotation.y -= dt * 0.35;
      }
    }

    // Smoothly scale Acoustic wave ribbons in/out
    if (waveGroupRef.current) {
      const waveScale = THREE.MathUtils.lerp(
        waveGroupRef.current.scale.x,
        mode === 'voice' ? 1 : 0.001,
        0.08
      );
      waveGroupRef.current.scale.setScalar(waveScale);
      waveGroupRef.current.visible = waveScale > 0.02;
      if (!reducedMotion) {
        waveGroupRef.current.rotation.x = Math.sin(t * 0.9) * 0.22;
      }
    }

    // Animate expanding shockwave torus ring
    if (shockwaveRef.current) {
      if (pulse > 0.01) {
        shockwaveRef.current.visible = true;
        const progress = 1 - pulse;
        shockwaveRef.current.scale.setScalar(0.8 + progress * 3.4);
        const mat = shockwaveRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = pulse * 0.65;
      } else {
        shockwaveRef.current.visible = false;
      }
    }

    // Orbital gyro rings
    if (!reducedMotion) {
      if (ringARef.current) ringARef.current.rotation.z += dt * 0.14;
      if (ringBRef.current) ringBRef.current.rotation.z -= dt * 0.1;
      if (ringCRef.current) ringCRef.current.rotation.x += dt * 0.08;
    }
  });

  const cyanColor = isDark ? '#22D3EE' : '#0891B2';
  const emeraldColor = isDark ? '#10B981' : '#059669';
  const indigoColor = isDark ? '#818CF8' : '#4F46E5';

  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.85} />
      <pointLight position={[5, 5, 5]} intensity={1.6} color={cyanColor} />
      <pointLight position={[-5, -4, -3]} intensity={1.2} color={emeraldColor} />
      <pointLight position={[0, 6, -4]} intensity={0.8} color={indigoColor} />

      <group ref={rootRef}>
        {/* Custom GLSL Morphing Plasma Core */}
        <mesh scale={mode === 'cloud' ? 0.86 : mode === 'voice' ? 0.72 : 1.0}>
          <icosahedronGeometry args={[1.02, 5]} />
          <shaderMaterial
            ref={coreMatRef}
            vertexShader={coreVertexShader}
            fragmentShader={coreFragmentShader}
            uniforms={coreUniforms}
            transparent
            depthWrite={false}
          />
        </mesh>

        {/* Inner Geodesic Wireframe Cage */}
        <mesh>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshBasicMaterial
            color={cyanColor}
            wireframe
            transparent
            opacity={isDark ? 0.16 : 0.18}
          />
        </mesh>

        {/* Dynamic Synaptic Edge Lines */}
        <lineSegments>
          <bufferGeometry ref={lineGeoRef}>
            <bufferAttribute
              attach="attributes-position"
              array={linePositionsArray}
              count={edges.length * 2}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={cyanColor}
            transparent
            opacity={mode === 'voice' ? (isDark ? 0.14 : 0.16) : isDark ? 0.24 : 0.26}
          />
        </lineSegments>

        {/* 156 Morphing Instanced Nodes */}
        <instancedMesh ref={nodesRef} args={[undefined, undefined, NODE_COUNT]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshStandardMaterial
            roughness={0.2}
            metalness={0.35}
            emissive={isDark ? '#164E63' : '#0E7490'}
            emissiveIntensity={isDark ? 0.85 : 0.25}
          />
        </instancedMesh>

        {/* 64 Live Traveling Signal Photon Pulses */}
        <instancedMesh ref={pulsesRef} args={[undefined, undefined, PULSE_COUNT]}>
          <sphereGeometry args={[0.028, 8, 8]} />
          <meshBasicMaterial
            color={isDark ? '#F8FAFC' : '#0891B2'}
            transparent
            opacity={isDark ? 0.92 : 0.78}
          />
        </instancedMesh>

        {/* CLOUD Mode: Orbiting Containerized Kubernetes Pods */}
        <group ref={podsGroupRef} scale={0.001} visible={false}>
          {cloudPods.map((pod, idx) => (
            <mesh
              key={idx}
              position={[
                Math.cos(pod.angle) * pod.radius,
                pod.y,
                Math.sin(pod.angle) * pod.radius,
              ]}
              rotation={[idx * 0.4, pod.angle, idx * 0.2]}
            >
              <octahedronGeometry args={[pod.scale, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? cyanColor : emeraldColor}
                emissive={idx % 2 === 0 ? cyanColor : emeraldColor}
                emissiveIntensity={isDark ? 0.75 : 0.3}
                wireframe={idx % 3 === 0}
                roughness={0.25}
                metalness={0.6}
              />
            </mesh>
          ))}
        </group>

        {/* VOICE Mode: Dual-Parent Harmonic Acoustic Ribbons */}
        <group ref={waveGroupRef} scale={0.001} visible={false}>
          <mesh geometry={waveTubeA}>
            <meshBasicMaterial
              color={cyanColor}
              transparent
              opacity={isDark ? 0.82 : 0.75}
            />
          </mesh>
          <mesh geometry={waveTubeB}>
            <meshBasicMaterial
              color={emeraldColor}
              transparent
              opacity={isDark ? 0.82 : 0.75}
            />
          </mesh>
        </group>

        {/* Click/Tap Shockwave Pulse Ring */}
        <mesh ref={shockwaveRef} visible={false} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1, 0.018, 12, 72]} />
          <meshBasicMaterial color={cyanColor} transparent opacity={0} />
        </mesh>

        {/* Gyroscopic Orbital Rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[2.52, 0.008, 12, 108]} />
          <meshBasicMaterial
            color={cyanColor}
            transparent
            opacity={isDark ? 0.42 : 0.42}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.05, -0.5, 0.4]}>
          <torusGeometry args={[2.76, 0.007, 12, 108]} />
          <meshBasicMaterial
            color={emeraldColor}
            transparent
            opacity={isDark ? 0.32 : 0.35}
          />
        </mesh>

        <mesh ref={ringCRef} rotation={[0.45, Math.PI / 2.2, 0.2]}>
          <torusGeometry args={[2.22, 0.006, 10, 96]} />
          <meshBasicMaterial
            color={indigoColor}
            transparent
            opacity={isDark ? 0.24 : 0.26}
          />
        </mesh>
      </group>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Public Interactive Component Wrapper                                       */
/* -------------------------------------------------------------------------- */

const MODE_META: Array<{
  id: GlobeMode;
  label: string;
  caption: string;
  Icon: typeof Network;
}> = [
  {
    id: 'neural',
    label: 'Neural',
    caption: 'Synaptic AI Core • 156 nodes • 64 live pulses',
    Icon: Network,
  },
  {
    id: 'cloud',
    label: 'Cloud',
    caption: 'Kubernetes Mesh • 3-tier orbital pods',
    Icon: Cloud,
  },
  {
    id: 'voice',
    label: 'Voice',
    caption: 'Dual-Parent Acoustic Wave • AAC Synthesis',
    Icon: AudioWaveform,
  },
];

export default function NeuralGlobeCanvas({
  mode: controlledMode,
  onModeChange,
}: NeuralGlobeCanvasProps) {
  const { theme } = useTheme();
  const { playSwitch, playPulseChord } = useSound();
  const webglAvailable = useWebGLAvailable();
  const reducedMotion = useReducedMotion();

  const [internalMode, setInternalMode] = useState<GlobeMode>('neural');
  const [pulseTrigger, setPulseTrigger] = useState(0);

  const activeMode = controlledMode ?? internalMode;
  const setMode = (next: GlobeMode, idx: number) => {
    setInternalMode(next);
    onModeChange?.(next);
    setPulseTrigger((c) => c + 1);
    playSwitch(idx);
  };

  const triggerPulse = () => {
    setPulseTrigger((c) => c + 1);
    playPulseChord();
  };

  const activeMeta =
    MODE_META.find((m) => m.id === activeMode) ?? MODE_META[0];

  return (
    <div className="relative flex flex-col items-center">
      {/* Interactive 3D Viewport */}
      <div
        role="button"
        tabIndex={0}
        onClick={triggerPulse}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerPulse();
          }
        }}
        title="Click to send an energy pulse"
        aria-label={`Interactive 3D visualization in ${activeMeta.label} mode. Click to pulse.`}
        className="group relative h-[380px] w-full cursor-pointer select-none focus:outline-none sm:h-[460px] lg:h-[560px]"
      >
        {/* Ambient radial bloom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-auto h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl transition-all duration-700 group-hover:scale-110 dark:bg-[#22D3EE]/20 sm:h-80 sm:w-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-10 h-48 w-48 rounded-full bg-emerald-400/15 blur-3xl dark:bg-[#10B981]/16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-8 h-40 w-40 rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/15"
        />

        {/* Subtle interactive corner telemetry badge */}
        <div className="pointer-events-none absolute right-3 top-3 z-10 hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/75 px-2.5 py-1 font-mono text-[10px] text-slate-600 backdrop-blur-md dark:border-[#1F2937] dark:bg-[#111827]/75 dark:text-slate-300 sm:inline-flex">
          <Sparkles className="h-3 w-3 text-cyan-600 dark:text-[#22D3EE]" />
          CLICK TO PULSE
        </div>

        {!webglAvailable ? (
          <NeuralGlobeFallback />
        ) : (
          <WebGLErrorBoundary fallback={<NeuralGlobeFallback />}>
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [0, 0, 6.4], fov: 42 }}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
              }}
              frameloop={reducedMotion ? 'demand' : 'always'}
            >
              <NeuralObservatoryScene
                mode={activeMode}
                pulseTrigger={pulseTrigger}
                reducedMotion={reducedMotion}
                isDark={theme === 'dark'}
              />
            </Canvas>
          </WebGLErrorBoundary>
        )}
      </div>

      {/* Mode Morph Switcher Control Dock */}
      <div className="relative z-10 -mt-3 flex flex-col items-center gap-2">
        <div
          className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/85 p-1 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-[#1F2937] dark:bg-[#111827]/85 dark:shadow-black/30"
          role="tablist"
          aria-label="3D visualization mode"
        >
          {MODE_META.map(({ id, label, Icon }, idx) => {
            const selected = activeMode === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMode(id, idx)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                  selected
                    ? 'text-white dark:text-[#050811]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-[#F8FAFC]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="globe-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-[#22D3EE] dark:to-[#10B981]"
                  />
                )}
                <span className="opacity-65">0{idx + 1}</span>
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          {activeMeta.caption}
        </p>
      </div>
    </div>
  );
}
