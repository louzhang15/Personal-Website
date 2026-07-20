import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Float } from '@react-three/drei';
import { useMemo, useRef, useState } from 'react';
import type { Group, Mesh } from 'three';
import * as THREE from 'three';
import type { LogDispatcher } from '../types';
import { IconDownload, IconGithub, IconLinkedin } from './icons';

type HeroAssemblyProps = {
  onLog: LogDispatcher;
  flicker: () => void;
};

function BlueprintPart({
  position,
  size,
  color,
  exploded,
  offset,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  exploded: boolean;
  offset: [number, number, number];
}) {
  const ref = useRef<Mesh>(null);
  const target = useMemo(() => new THREE.Vector3(...position), [position]);
  const expanded = useMemo(
    () => new THREE.Vector3(position[0] + offset[0], position[1] + offset[1], position[2] + offset[2]),
    [offset, position],
  );

  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    mesh.position.lerp(exploded ? expanded : target, 0.14);
    mesh.rotation.x += 0.002;
    mesh.rotation.y += 0.003;
  });

  return (
    <mesh ref={ref} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={0.68} roughness={0.22} transparent opacity={0.78} />
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(...size)]} />
        <lineBasicMaterial color="#8fc0ff" transparent opacity={0.72} />
      </lineSegments>
    </mesh>
  );
}

function SensorParticles({ active }: { active: boolean }) {
  const points = useMemo(() => {
    return Array.from({ length: 90 }, (_, index) => {
      const angle = index * 0.42;
      const radius = 1.2 + (index % 12) * 0.12;
      return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(index) * 0.45, Math.sin(angle) * radius);
    });
  }, []);

  const ref = useRef<Group>(null);
  useFrame(({ pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.y += active ? 0.012 : 0.004;
    ref.current.rotation.x = pointer.y * 0.16;
  });

  return (
    <group ref={ref}>
      {points.map((point, index) => (
        <mesh position={point} key={`${point.x}-${index}`}>
          <sphereGeometry args={[active ? 0.018 : 0.012, 8, 8]} />
          <meshBasicMaterial color={index % 3 === 0 ? '#f97316' : '#3b82f6'} transparent opacity={0.72} />
        </mesh>
      ))}
    </group>
  );
}

function AssemblyScene({ exploded }: { exploded: boolean }) {
  const group = useRef<Group>(null);

  useFrame(({ pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.24, 0.08);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.16, 0.08);
  });

  return (
    <>
      <ambientLight intensity={0.42} />
      <directionalLight position={[5, 8, 6]} intensity={2.2} color="#cfe4ff" />
      <pointLight position={[-4, -2, 3]} intensity={1.4} color="#f97316" />
      <Float speed={1.1} rotationIntensity={0.16} floatIntensity={0.26}>
        <group ref={group}>
          <BlueprintPart position={[0, 0, 0]} size={[2.2, 0.34, 1.25]} color="#1f5fbf" exploded={exploded} offset={[0, 0, 0]} />
          <BlueprintPart position={[-1.42, 0.24, 0]} size={[0.28, 1.2, 1.54]} color="#2d7df0" exploded={exploded} offset={[-0.84, 0.44, 0]} />
          <BlueprintPart position={[1.42, 0.24, 0]} size={[0.28, 1.2, 1.54]} color="#2d7df0" exploded={exploded} offset={[0.84, 0.44, 0]} />
          <BlueprintPart position={[0, 0.78, 0]} size={[1.35, 0.18, 1.68]} color="#f97316" exploded={exploded} offset={[0, 0.92, 0]} />
          <BlueprintPart position={[0, -0.58, 0]} size={[1.7, 0.16, 0.28]} color="#174ea6" exploded={exploded} offset={[0, -0.72, -0.18]} />
          <Line
            points={[
              [-2.4, -1.05, -1.4],
              [2.4, -1.05, -1.4],
              [2.4, 1.55, -1.4],
              [-2.4, 1.55, -1.4],
              [-2.4, -1.05, -1.4],
            ]}
            color="#3b82f6"
            transparent
            opacity={0.55}
          />
          <SensorParticles active={exploded} />
        </group>
      </Float>
    </>
  );
}

export function HeroAssembly({ onLog, flicker }: HeroAssemblyProps) {
  const [exploded, setExploded] = useState(false);

  const toggleExploded = () => {
    setExploded((value) => !value);
    flicker();
    onLog(exploded ? 'ASSEMBLY_VIEW: LATCHED_COMPACT' : 'ASSEMBLY_VIEW: EXPLODED_CAD_SEPARATION', 'alert');
  };

  return (
    <section className="hero" aria-label="Interactive mechanical assembly">
      <div className="coordinate coord-a">[45.5017 N, 73.5673 W] // POLYMTL</div>
      <div className="coordinate coord-b">[MECH_SYS // 06_SEC_SCAN]</div>
      <div className="scanline" />
      <Canvas camera={{ position: [0, 1.1, 5.2], fov: 45 }} shadows>
        <AssemblyScene exploded={exploded} />
        <OrbitControls enableZoom={false} enablePan={false} dampingFactor={0.14} rotateSpeed={0.42} />
      </Canvas>
      <div className="hero-copy">
        <p className="eyebrow">LOUIS ZHANG // POLYTECHNIQUE MONTREAL &rsquo;27 // EN_FR_CN</p>
        <h1>
          <span className="hero-h1-name">Louis</span>
          <span className="hero-h1-name">Zhang</span>
        </h1>
        <p className="hero-tagline">
          CAD-driven systems across manufacturing, aerospace &amp; robotics.
        </p>
        <p className="hero-detail">
          Currently interning at Tesla's LFP factory — LFP Cell Mfg for Megapacks &middot; Lockheed Martin alum &middot;
          CSA Lunar LEAP — 12% mass reduction at 2.5&times; safety factor.
        </p>
        <div className="hero-actions">
          <a
            href="/resume.pdf"
            className="hero-cta-primary"
            aria-label="Download resume PDF"
            onClick={() => onLog('RESUME_DOWNLOAD // PDF_STREAM_INITIATED', 'alert')}
          >
            <IconDownload size={15} />
            Resume
          </a>
          <a
            href="https://github.com/Louiszhang2005-1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            onClick={() => onLog('GITHUB_ACCESS // PROFILE_OPENED', 'access')}
          >
            <IconGithub size={15} />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/louiszhang2005"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            onClick={() => onLog('LINKEDIN_ACCESS // PROFILE_OPENED', 'access')}
          >
            <IconLinkedin size={15} />
            LinkedIn
          </a>
          <button type="button" onClick={toggleExploded} className="hero-cta-secondary">
            {exploded ? 'Latch Assembly' : 'Exploded View'}
          </button>
        </div>
      </div>
      <div className="hotspot hotspot-tesla" onMouseEnter={() => onLog('HOTSPOT: TESLA_MANUFACTURING_CELL // SUMMER_26', 'access')}>
        TESLA
      </div>
      <div className="hotspot hotspot-csa" onMouseEnter={() => onLog('HOTSPOT: CSA_LUNAR_PAYLOAD_TUBE // 12PCT_MASS_REDUCTION', 'access')}>
        CSA LEAP
      </div>
      <div className="hotspot hotspot-lockheed" onMouseEnter={() => onLog('HOTSPOT: LOCKHEED_STRUCTURAL_STANDARD // CATIA_GDT', 'scan')}>
        LOCKHEED
      </div>
    </section>
  );
}
