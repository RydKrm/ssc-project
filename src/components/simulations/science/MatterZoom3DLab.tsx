"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, RotateCcw, ZoomIn } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

const STAGES = [
  {
    id: "object",
    label: "১. বস্তু (১×)",
    zoom: 0,
    scaleText: "১× (খালি চোখ)",
    title: "বাইরে থেকে একটি নিরেট, মসৃণ কঠিন বস্তু",
    desc: "খালি চোখে দেখলে বরফ বা লোহার এই টুকরোটিকে পুরোপুরি অবিচ্ছিন্ন ও নিরেট মনে হয় — ভেতরে কোনো কণা বা ফাঁকা জায়গা দেখা যায় না।",
  },
  {
    id: "surface",
    label: "২. কাছে (১০³×)",
    zoom: 38,
    scaleText: "১০³× (মাইক্রোস্কোপ)",
    title: "কাছে গেলে মসৃণ দেয়ালের আড়াল ভাঙতে শুরু করে",
    desc: "বস্তুটির পৃষ্ঠে আরও কাছে জুম করলে বোঝা যায়, বাইরের মসৃণ চেহারাটা আসলে অসংখ্য ক্ষুদ্র কণার ঘন স্তরের সমষ্টি!",
  },
  {
    id: "lattice",
    label: "৩. কণার জগৎ (১০⁷×)",
    zoom: 72,
    scaleText: "১০⁷× (আণবিক স্তর)",
    title: "ভেতরে ঢুকে পড়লাম — অসংখ্য কাঁপতে থাকা কণার সারি!",
    desc: "দেখো, কঠিন বস্তুটি আসলে নিরেট নয় — এটি নিয়মিতভাবে সাজানো অসংখ্য ক্ষুদ্র কণার সমষ্টি, যারা নিজ স্থানে ক্রমাগত কাঁপছে ও পরস্পরের সাথে আকর্ষণ বলে যুক্ত!",
  },
  {
    id: "bond",
    label: "৪. অতি কাছে (১০⁹×)",
    zoom: 100,
    scaleText: "১০⁹× (ন্যানো স্তর)",
    title: "পাশাপাশি দুটি কণা, আকর্ষণ বল ও মধ্যবর্তী ফাঁকা স্থান",
    desc: "সবচেয়ে কাছে এসে দেখো — দুটি কণার মাঝখানেও কিন্তু কিছুটা ফাঁকা জায়গা আছে, আর উজ্জ্বল আকর্ষণ বল তাদের কাছে ধরে রেখেছে!",
  },
] as const;

function getStage(zoom: number) {
  if (zoom < 24) return STAGES[0];
  if (zoom < 56) return STAGES[1];
  if (zoom < 86) return STAGES[2];
  return STAGES[3];
}

const GRID = 5;
const SPACING = 0.56;
const HALF = ((GRID - 1) * SPACING) / 2;

interface BaseParticle {
  x: number;
  y: number;
  z: number;
  phase: number;
}

function MatterZoomScene({ zoom }: { zoom: number }) {
  const { camera } = useThree();
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const tempObj = useMemo(() => new THREE.Object3D(), []);
  const dirRef = useRef(new THREE.Vector3(1, 0.72, 1.05).normalize());
  const currentDistRef = useRef(6.4);

  // Smoothly interpolate zoom (0..100 -> distance 6.4 .. 1.08)
  const targetDist = 6.4 - (zoom / 100) * 5.32;
  const particleReveal = THREE.MathUtils.smoothstep(zoom, 18, 62);
  const outerOpacity = 1 - THREE.MathUtils.smoothstep(zoom, 22, 68);
  const bondOpacity = THREE.MathUtils.smoothstep(zoom, 38, 78) * 0.55;
  const centerPairGlow = THREE.MathUtils.smoothstep(zoom, 74, 98);

  // 5x5x5 = 125 crystal lattice particles
  const particles = useMemo<BaseParticle[]>(() => {
    const list: BaseParticle[] = [];
    for (let ix = 0; ix < GRID; ix++) {
      for (let iy = 0; iy < GRID; iy++) {
        for (let iz = 0; iz < GRID; iz++) {
          list.push({
            x: ix * SPACING - HALF,
            y: iy * SPACING - HALF,
            z: iz * SPACING - HALF,
            phase: ix * 1.13 + iy * 1.71 + iz * 0.97,
          });
        }
      }
    }
    return list;
  }, []);

  // Single BufferGeometry for all neighbor bonds inside the lattice
  const bondGeometry = useMemo(() => {
    const verts: number[] = [];
    const idx = (x: number, y: number, z: number) =>
      x * GRID * GRID + y * GRID + z;

    for (let ix = 0; ix < GRID; ix++) {
      for (let iy = 0; iy < GRID; iy++) {
        for (let iz = 0; iz < GRID; iz++) {
          const a = particles[idx(ix, iy, iz)];
          if (ix < GRID - 1) {
            const b = particles[idx(ix + 1, iy, iz)];
            verts.push(a.x, a.y, a.z, b.x, b.y, b.z);
          }
          if (iy < GRID - 1) {
            const b = particles[idx(ix, iy + 1, iz)];
            verts.push(a.x, a.y, a.z, b.x, b.y, b.z);
          }
          if (iz < GRID - 1) {
            const b = particles[idx(ix, iy, iz + 1)];
            verts.push(a.x, a.y, a.z, b.x, b.y, b.z);
          }
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  }, [particles]);

  const boxEdges = useMemo(() => {
    const box = new THREE.BoxGeometry(2.74, 2.74, 2.74);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  // Caliper lines showing exact center-to-center intermolecular distance (d)
  const distanceCaliperGeo = useMemo(() => {
    const yCal = -0.31;
    const verts = [
      // Left vertical tick from particle 1 center down to caliper
      0, -0.17, 0, 0, yCal - 0.04, 0,
      // Right vertical tick from particle 2 center down to caliper
      SPACING, -0.17, 0, SPACING, yCal - 0.04, 0,
      // Horizontal distance bar
      0, yCal, 0, SPACING, yCal, 0,
    ];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      bondGeometry.dispose();
      boxEdges.dispose();
      distanceCaliperGeo.dispose();
    };
  }, [bondGeometry, boxEdges, distanceCaliperGeo]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Update camera distance smoothly while preserving user's drag angle
    const currentLen = camera.position.length();
    if (currentLen > 0.01) {
      dirRef.current.copy(camera.position).divideScalar(currentLen);
    }
    currentDistRef.current = THREE.MathUtils.lerp(
      currentDistRef.current,
      targetDist,
      Math.min(1, delta * 5.2)
    );
    camera.position.copy(dirRef.current).multiplyScalar(currentDistRef.current);

    // Gentle ambient rotation only when zoomed out at the object view
    if (groupRef.current && zoom < 35) {
      groupRef.current.rotation.y += delta * 0.22 * (1 - zoom / 35);
    }

    // Animate 125 vibrating particles inside InstancedMesh
    if (meshRef.current) {
      const vibAmp = 0.018 + particleReveal * 0.018;
      const baseScale = 0.72 + particleReveal * 0.34;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        tempObj.position.set(
          p.x + Math.sin(t * 5.5 + p.phase) * vibAmp,
          p.y + Math.cos(t * 5.1 + p.phase * 1.2) * vibAmp,
          p.z + Math.sin(t * 4.8 + p.phase * 0.8) * vibAmp
        );
        tempObj.scale.setScalar(baseScale);
        tempObj.updateMatrix();
        meshRef.current.setMatrixAt(i, tempObj.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Solid outer crystalline ice/matter shell (fades as you zoom in) */}
      {outerOpacity > 0.01 ? (
        <mesh>
          <boxGeometry args={[2.74, 2.74, 2.74]} />
          <meshPhysicalMaterial
            color="#60a5fa"
            roughness={0.18}
            metalness={0.05}
            transparent
            opacity={outerOpacity * 0.88}
            depthWrite={outerOpacity > 0.65}
          />
        </mesh>
      ) : null}

      {/* Crisp glowing cube edges */}
      {outerOpacity > 0.02 ? (
        <lineSegments geometry={boxEdges}>
          <lineBasicMaterial
            color="#bae6fd"
            transparent
            opacity={outerOpacity * 0.9}
          />
        </lineSegments>
      ) : null}

      {/* Subtle neighbor intermolecular attraction bonds */}
      {bondOpacity > 0.01 ? (
        <lineSegments geometry={bondGeometry}>
          <lineBasicMaterial
            color="#60a5fa"
            transparent
            opacity={bondOpacity}
          />
        </lineSegments>
      ) : null}

      {/* 125 vibrating 3D particles */}
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, particles.length]}
        visible={zoom > 8}
      >
        <sphereGeometry args={[0.115, 18, 18]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#1d4ed8"
          emissiveIntensity={0.35 + particleReveal * 0.4}
          roughness={0.25}
          metalness={0.18}
          transparent
          opacity={Math.max(0.08, particleReveal)}
        />
      </instancedMesh>

      {/* Highlighted central pair: intermolecular force + distance caliper */}
      {centerPairGlow > 0.02 ? (
        <group>
          {/* Particle 1 */}
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.15, 24, 24]} />
            <meshStandardMaterial
              color="#93c5fd"
              emissive="#3b82f6"
              emissiveIntensity={0.8 * centerPairGlow}
              roughness={0.2}
              transparent
              opacity={centerPairGlow}
            />
          </mesh>

          {/* Particle 2 */}
          <mesh position={[SPACING, 0, 0]}>
            <sphereGeometry args={[0.15, 24, 24]} />
            <meshStandardMaterial
              color="#93c5fd"
              emissive="#3b82f6"
              emissiveIntensity={0.8 * centerPairGlow}
              roughness={0.2}
              transparent
              opacity={centerPairGlow}
            />
          </mesh>

          {/* Glowing golden bond line = Intermolecular Force */}
          <mesh position={[SPACING / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.022, 0.022, SPACING - 0.24, 12]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={1.15 * centerPairGlow}
              transparent
              opacity={centerPairGlow * 0.95}
            />
          </mesh>

          {/* Inward force arrow cones pulling particles toward each other */}
          <mesh
            position={[SPACING / 2 - 0.075, 0, 0]}
            rotation={[0, 0, -Math.PI / 2]}
          >
            <coneGeometry args={[0.042, 0.085, 16]} />
            <meshStandardMaterial
              color="#fde047"
              emissive="#f59e0b"
              emissiveIntensity={1.2 * centerPairGlow}
              transparent
              opacity={centerPairGlow}
            />
          </mesh>
          <mesh
            position={[SPACING / 2 + 0.075, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <coneGeometry args={[0.042, 0.085, 16]} />
            <meshStandardMaterial
              color="#fde047"
              emissive="#f59e0b"
              emissiveIntensity={1.2 * centerPairGlow}
              transparent
              opacity={centerPairGlow}
            />
          </mesh>

          {/* Purple 3D caliper = Intermolecular Distance (d) */}
          <lineSegments geometry={distanceCaliperGeo}>
            <lineBasicMaterial
              color="#c084fc"
              transparent
              opacity={centerPairGlow}
            />
          </lineSegments>
          <mesh position={[0.035, -0.31, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.026, 0.06, 12]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#a855f7"
              emissiveIntensity={0.85 * centerPairGlow}
              transparent
              opacity={centerPairGlow}
            />
          </mesh>
          <mesh
            position={[SPACING - 0.035, -0.31, 0]}
            rotation={[0, 0, -Math.PI / 2]}
          >
            <coneGeometry args={[0.026, 0.06, 12]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#a855f7"
              emissiveIntensity={0.85 * centerPairGlow}
              transparent
              opacity={centerPairGlow}
            />
          </mesh>

          {/* Crisp floating 3D HTML labels visible when zoomed close */}
          {zoom >= 78 ? (
            <>
              <Html
                position={[SPACING / 2, 0.27, 0]}
                center
                zIndexRange={[10, 0]}
                style={{ pointerEvents: "none" }}
              >
                <div className="whitespace-nowrap rounded-full border border-amber-400/70 bg-slate-950/90 px-2.5 py-0.5 text-[11px] font-bold text-amber-300 shadow-lg backdrop-blur-sm">
                  আন্তঃআণবিক বল (→←)
                </div>
              </Html>

              <Html
                position={[SPACING / 2, -0.44, 0]}
                center
                zIndexRange={[10, 0]}
                style={{ pointerEvents: "none" }}
              >
                <div className="whitespace-nowrap rounded-full border border-purple-400/70 bg-slate-950/90 px-2.5 py-0.5 text-[11px] font-bold text-purple-300 shadow-lg backdrop-blur-sm">
                  আন্তঃআণবিক দূরত্ব (d)
                </div>
              </Html>
            </>
          ) : null}
        </group>
      ) : null}
    </group>
  );
}

export function MatterZoom3DLab() {
  const [zoom, setZoom] = useState(0);
  const [autoZoom, setAutoZoom] = useState(false);

  useEffect(() => {
    if (!autoZoom) return;
    const id = window.setInterval(() => {
      setZoom((prev) => {
        if (prev >= 100) {
          setAutoZoom(false);
          return 100;
        }
        return Math.min(100, prev + 1.2);
      });
    }, 55);
    return () => window.clearInterval(id);
  }, [autoZoom]);

  const stage = getStage(zoom);

  const handleToggleAuto = () => {
    if (zoom >= 100 && !autoZoom) {
      setZoom(0);
      setAutoZoom(true);
    } else {
      setAutoZoom((prev) => !prev);
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Three.js ৩ডি জুম অ্যানিমেশন · বস্তুর ভেতরে কণার জগৎ</span>
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {stage.title}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="rounded-lg bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-accent">
            {stage.scaleText}
          </span>
          <button
            type="button"
            onClick={handleToggleAuto}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            {autoZoom ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>থামান</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{zoom >= 100 ? "আবার জুম" : "অটো জুম"}</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoZoom(false);
              setZoom(0);
            }}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Stage presets & zoom slider */}
      <div className="space-y-2.5 border-b border-border/70 px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {STAGES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setAutoZoom(false);
                setZoom(s.zoom);
              }}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                stage.id === s.id
                  ? "border-accent bg-accent/10 font-semibold text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="shrink-0 text-[11px] font-medium text-subtle">
            জুম:
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={zoom}
            onChange={(e) => {
              setAutoZoom(false);
              setZoom(Number(e.target.value));
            }}
            aria-label="৩ডি বস্তুর ভেতরে জুম করুন"
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-muted accent-blue-600"
          />
          <span className="w-10 shrink-0 text-right font-mono text-xs font-bold text-foreground">
            {toBanglaDigits(Math.round(zoom))}%
          </span>
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="p-3 sm:p-4">
        <div className="relative h-[300px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 sm:h-[360px]">
          <Canvas
            camera={{ position: [4.1, 3.0, 4.3], fov: 42 }}
            dpr={[1, 2]}
          >
            <color attach="background" args={["#060a14"]} />
            <ambientLight intensity={0.65} />
            <directionalLight position={[6, 8, 5]} intensity={1.35} color="#f8fafc" />
            <pointLight position={[-5, -3, -4]} intensity={0.8} color="#38bdf8" />
            <pointLight position={[2, -4, 5]} intensity={0.45} color="#f59e0b" />
            <MatterZoomScene zoom={zoom} />
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              dampingFactor={0.08}
            />
          </Canvas>

          <div className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-md bg-slate-900/75 px-2 py-1 text-[10px] font-medium text-slate-300 backdrop-blur-sm">
            মাউস বা আঙুল দিয়ে ৩ডি-তে ঘুরিয়ে দেখো
          </div>
        </div>

        <p className="mt-3 rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {stage.desc}
        </p>

        {/* Legend highlighting intermolecular force vs distance */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full bg-amber-400"
              aria-hidden="true"
            />
            <span>আন্তঃআণবিক বল (কণাগুলোকে →← কাছে টানে)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full bg-purple-400"
              aria-hidden="true"
            />
            <span>আন্তঃআণবিক দূরত্ব (দুটি কণার কেন্দ্রের দূরত্ব, d)</span>
          </span>
        </div>
      </div>
    </div>
  );
}
