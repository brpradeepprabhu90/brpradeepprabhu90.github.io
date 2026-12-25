import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';
import {
  useInViewport,
  useReducedMotion,
  useWebGLAvailable,
} from '../hooks/usePerformance';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import { portfolioData } from '../data/portfolio';

interface SkillNodeData {
  name: string;
  category: string;
  position: THREE.Vector3;
  color: string;
  clusterIndex: number;
}

interface SceneProps {
  activeCategory: string | null;
  hoveredSkill: string | null;
  onHoverSkill: (skill: string | null, category: string | null) => void;
  isDark: boolean;
  reducedMotion: boolean;
}

function ConstellationScene({
  activeCategory,
  hoveredSkill,
  onHoverSkill,
  isDark,
  reducedMotion,
}: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, lineGeo, clusterCenters } = useMemo(() => {
    const centers = [
      new THREE.Vector3(-1.85, 0.35, 0.2), // Cloud & DevOps
      new THREE.Vector3(0.05, -0.25, 0.5), // Backend & Full-Stack
      new THREE.Vector3(1.85, 0.4, -0.15), // AI & Leadership
    ];

    const list: SkillNodeData[] = [];
    const segs: number[] = [];

    portfolioData.coreExpertise.forEach((group, cIdx) => {
      const center = centers[cIdx];
      const count = group.skills.length;
      const color = group.accent === 'cyan' ? '#22D3EE' : '#10B981';

      group.skills.forEach((skill, sIdx) => {
        const angle = (sIdx / count) * Math.PI * 2 + cIdx * 0.6;
        const radius = count > 4 ? 1.08 : 0.85;
        const pos = new THREE.Vector3(
          center.x + Math.cos(angle) * radius * 0.88,
          center.y + Math.sin(angle) * radius * 0.72,
          center.z + Math.sin(angle * 2) * 0.48
        );

        list.push({
          name: skill,
          category: group.category,
          position: pos,
          color,
          clusterIndex: cIdx,
        });

        // Spoke line from cluster hub to skill node
        segs.push(center.x, center.y, center.z, pos.x, pos.y, pos.z);
      });
    });

    // Bridge lines between cluster hubs
    segs.push(
      centers[0].x,
      centers[0].y,
      centers[0].z,
      centers[1].x,
      centers[1].y,
      centers[1].z,
      centers[1].x,
      centers[1].y,
      centers[1].z,
      centers[2].x,
      centers[2].y,
      centers[2].z
    );

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));

    return { nodes: list, lineGeo: geo, clusterCenters: centers };
  }, []);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
    };
  }, [lineGeo]);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.25 + Math.sin(state.clock.elapsedTime * 0.35) * 0.14,
      0.04
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.18 + Math.cos(state.clock.elapsedTime * 0.25) * 0.06,
      0.04
    );
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.07;
    void dt;
  });

  const lineColor = isDark ? '#22D3EE' : '#0891B2';

  return (
    <>
      <ambientLight intensity={isDark ? 0.65 : 0.9} />
      <pointLight position={[4, 4, 4]} intensity={1.4} color="#22D3EE" />
      <pointLight position={[-4, -3, 2]} intensity={1.2} color="#10B981" />

      <group ref={groupRef}>
        {/* Connecting constellation edges */}
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial
            color={lineColor}
            transparent
            opacity={isDark ? 0.28 : 0.32}
          />
        </lineSegments>

        {/* Cluster Hub Nodes */}
        {clusterCenters.map((center, idx) => {
          const group = portfolioData.coreExpertise[idx];
          const isActive =
            !activeCategory || activeCategory === group.category;
          const hubColor = group.accent === 'cyan'
            ? isDark ? '#22D3EE' : '#0891B2'
            : isDark ? '#10B981' : '#059669';

          return (
            <mesh key={group.category} position={center}>
              <octahedronGeometry args={[isActive ? 0.24 : 0.17, 0]} />
              <meshStandardMaterial
                color={hubColor}
                emissive={hubColor}
                emissiveIntensity={isActive ? (isDark ? 0.9 : 0.35) : 0.15}
                wireframe
                transparent
                opacity={isActive ? 0.95 : 0.35}
              />
            </mesh>
          );
        })}

        {/* Individual Interactive Skill Planets */}
        {nodes.map((node) => {
          const isActive = !activeCategory || activeCategory === node.category;
          const isHovered = hoveredSkill === node.name;
          const baseCol =
            node.color === '#22D3EE'
              ? isDark ? '#22D3EE' : '#0891B2'
              : isDark ? '#10B981' : '#059669';

          return (
            <mesh
              key={node.name}
              position={node.position}
              scale={isHovered ? 1.55 : isActive ? 1.05 : 0.68}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
                onHoverSkill(node.name, node.category);
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
                onHoverSkill(null, null);
              }}
            >
              <sphereGeometry args={[0.115, 16, 16]} />
              <meshStandardMaterial
                color={isHovered ? '#F8FAFC' : baseCol}
                emissive={baseCol}
                emissiveIntensity={isHovered ? 1.4 : isActive ? (isDark ? 0.75 : 0.28) : 0.1}
                roughness={0.2}
                metalness={0.4}
                transparent
                opacity={isActive ? 1 : 0.3}
              />
            </mesh>
          );
        })}
      </group>
    </>
  );
}

interface SkillConstellationCanvasProps {
  activeCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
}

export default function SkillConstellationCanvas({
  activeCategory,
  onSelectCategory,
}: SkillConstellationCanvasProps) {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const webglAvailable = useWebGLAvailable();
  const { ref, inView } = useInViewport<HTMLDivElement>('200px');
  const [hovered, setHovered] = useState<{
    skill: string;
    category: string;
  } | null>(null);

  return (
    <div
      ref={ref}
      className="relative h-[220px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50/90 via-cyan-50/30 to-emerald-50/30 dark:border-[#1F2937] dark:from-[#0B0F19] dark:via-[#0D1624] dark:to-[#0A1818]"
    >
      {/* Active Hover Tooltip Pill */}
      <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/85 px-3 py-1 font-mono text-[10px] font-semibold text-slate-700 backdrop-blur-md dark:border-[#1F2937] dark:bg-[#111827]/85 dark:text-slate-200">
        <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
        {hovered ? (
          <span>
            <span className="text-cyan-700 dark:text-[#22D3EE]">
              {hovered.skill}
            </span>{' '}
            • {hovered.category}
          </span>
        ) : (
          <span>3D SKILL CONSTELLATION • HOVER NODES</span>
        )}
      </div>

      {webglAvailable && inView ? (
        <WebGLErrorBoundary fallback={null}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.25, 5.2], fov: 44 }}
            gl={{ antialias: true, alpha: true }}
            frameloop={reducedMotion ? 'demand' : 'always'}
          >
            <ConstellationScene
              activeCategory={activeCategory}
              hoveredSkill={hovered?.skill ?? null}
              onHoverSkill={(skill, category) => {
                if (skill && category) {
                  setHovered({ skill, category });
                  onSelectCategory(category);
                } else {
                  setHovered(null);
                  onSelectCategory(null);
                }
              }}
              isDark={theme === 'dark'}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <div className="flex h-full items-center justify-center font-mono text-xs text-slate-400">
          Cloud • Full-Stack • Applied AI
        </div>
      )}
    </div>
  );
}
