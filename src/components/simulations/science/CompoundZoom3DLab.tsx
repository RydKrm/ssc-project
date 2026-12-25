"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, RotateCcw, ZoomIn } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

const STAGES = [
  {
    id: "cube",
    label: "১. পানির কিউব (১×)",
    zoom: 0,
    scaleText: "১× (খালি চোখ)",
    title: "এক টুকরো বিশুদ্ধ বরফ বা পানি (যৌগিক পদার্থ)",
    desc: "বাইরে থেকে দেখলে একে একটাই স্বচ্ছ পদার্থ মনে হয়! চলো জুম করে দেখি ভেতরে কয় ধরনের পরমাণু লুকিয়ে আছে!",
  },
  {
    id: "surface",
    label: "২. কাছে (১০³×)",
    zoom: 42,
    scaleText: "১০³×",
    title: "ভেতরে আলাদা আলাদা জোড়া-বাঁধা কণা দেখা যাচ্ছে!",
    desc: "লক্ষ করো — এখানে সোনার মতো শুধু এক রঙের বল নয়, বরং একাধিক রঙের পরমাণু একসাথে জুড়ে আছে!",
  },
  {
    id: "molecules",
    label: "৩. অণুর জগৎ (১০⁸×)",
    zoom: 90,
    scaleText: "১০⁸× (অণু স্তর)",
    title: "প্রতিটি পানির অণুতে ২ ধরনের পরমাণু (লাল ও সাদা) যুক্ত!",
    desc: "একটি লাল (অক্সিজেন) এবং দুটি সাদা (হাইড্রোজেন) — একের বেশি ভিন্ন ধরনের পরমাণু মিলে তৈরি হয়েছে বলেই পানি একটি যৌগিক পদার্থ!",
  },
] as const;

function getStage(zoom: number) {
  if (zoom < 28) return STAGES[0];
  if (zoom < 68) return STAGES[1];
  return STAGES[2];
}

const POSITIONS: Array<[number, number, number]> = [];
for (let x = -1; x <= 1; x++) {
  for (let y = -1; y <= 1; y++) {
    for (let z = -1; z <= 1; z++) {
      POSITIONS.push([x * 0.92, y * 0.88, z * 0.92]);
    }
  }
}

function WaterMolecule3D({
  position,
  phase,
  opacity,
  highlight,
}: {
  position: [number, number, number];
  phase: number;
  opacity: number;
  highlight?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.set(
      position[0] + Math.sin(t * 2.1 + phase) * 0.03,
      position[1] + Math.cos(t * 1.9 + phase) * 0.03,
      position[2] + Math.sin(t * 1.7 + phase) * 0.03
    );
    ref.current.rotation.y = Math.sin(t * 0.9 + phase) * 0.25;
  });

  return (
    <group ref={ref}>
      {/* Oxygen atom (large red) */}
      <mesh>
        <sphereGeometry args={[highlight ? 0.19 : 0.165, 20, 20]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#991b1b"
          emissiveIntensity={highlight ? 0.55 : 0.28}
          roughness={0.25}
          transparent
          opacity={opacity}
        />
      </mesh>
      {/* Two Hydrogen atoms (smaller white) */}
      <mesh position={[-0.19, 0.15, 0]}>
        <sphereGeometry args={[highlight ? 0.115 : 0.1, 16, 16]} />
        <meshStandardMaterial
          color="#f8fafc"
          emissive="#64748b"
          emissiveIntensity={highlight ? 0.3 : 0.12}
          roughness={0.25}
          transparent
          opacity={opacity}
        />
      </mesh>
      <mesh position={[0.19, 0.15, 0]}>
        <sphereGeometry args={[highlight ? 0.115 : 0.1, 16, 16]} />
        <meshStandardMaterial
          color="#f8fafc"
          emissive="#64748b"
          emissiveIntensity={highlight ? 0.3 : 0.12}
          roughness={0.25}
          transparent
          opacity={opacity}
        />
      </mesh>
      {/* Crisp bonds */}
      <mesh position={[-0.1, 0.08, 0]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.025, 0.025, 0.22, 8]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={opacity} />
      </mesh>
      <mesh position={[0.1, 0.08, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <cylinderGeometry args={[0.025, 0.025, 0.22, 8]} />
        <meshStandardMaterial color="#cbd5e1" transparent opacity={opacity} />
      </mesh>
    </group>
  );
}

function WaterCompoundScene({ zoom }: { zoom: number }) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const dirRef = useRef(new THREE.Vector3(1, 0.68, 1.08).normalize());
  const currentDistRef = useRef(6.2);

  const targetDist = 6.2 - (zoom / 100) * 4.55;
  const outerOpacity = 1 - THREE.MathUtils.smoothstep(zoom, 18, 60);
  const molReveal = THREE.MathUtils.smoothstep(zoom, 12, 56);

  const boxEdges = useMemo(() => {
    const box = new THREE.BoxGeometry(2.68, 2.68, 2.68);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => {
      boxEdges.dispose();
    };
  }, [boxEdges]);

  useFrame((_, delta) => {
    const len = camera.position.length();
    if (len > 0.01) dirRef.current.copy(camera.position).divideScalar(len);
    currentDistRef.current = THREE.MathUtils.lerp(
      currentDistRef.current,
      targetDist,
      Math.min(1, delta * 5.2)
    );
    camera.position.copy(dirRef.current).multiplyScalar(currentDistRef.current);

    if (groupRef.current && zoom < 35) {
      groupRef.current.rotation.y += delta * 0.24;
    }
  });

  return (
    <group ref={groupRef}>
      {outerOpacity > 0.01 ? (
        <mesh>
          <boxGeometry args={[2.68, 2.68, 2.68]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            roughness={0.14}
            metalness={0.05}
            transparent
            opacity={outerOpacity * 0.78}
            depthWrite={outerOpacity > 0.6}
          />
        </mesh>
      ) : null}

      {outerOpacity > 0.02 ? (
        <lineSegments geometry={boxEdges}>
          <lineBasicMaterial
            color="#bae6fd"
            transparent
            opacity={outerOpacity * 0.9}
          />
        </lineSegments>
      ) : null}

      {zoom > 6
        ? POSITIONS.map((pos, idx) => (
            <WaterMolecule3D
              key={idx}
              position={pos}
              phase={idx * 0.9}
              opacity={Math.max(0.08, molReveal)}
              highlight={idx === 13}
            />
          ))
        : null}

      {zoom >= 76 ? (
        <>
          <Html position={[0, -0.34, 0]} center style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap rounded-full border border-rose-400/80 bg-slate-950/90 px-2.5 py-0.5 text-[11px] font-bold text-rose-300 shadow-lg">
              লাল = অক্সিজেন পরমাণু
            </div>
          </Html>
          <Html position={[0.25, 0.34, 0]} center style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap rounded-full border border-slate-300/80 bg-slate-950/90 px-2.5 py-0.5 text-[11px] font-bold text-slate-100 shadow-lg">
              সাদা = হাইড্রোজেন পরমাণু
            </div>
          </Html>
        </>
      ) : null}
    </group>
  );
}

export function CompoundZoom3DLab() {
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
        return Math.min(100, prev + 1.3);
      });
    }, 55);
    return () => window.clearInterval(id);
  }, [autoZoom]);

  const stage = getStage(zoom);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-cyan-500/35 bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-cyan-500/6 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-600 dark:text-cyan-400">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Three.js ৩ডি জুম · যৌগিক পদার্থ (পানি)</span>
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {stage.title}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="rounded-lg bg-cyan-500/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-600 dark:text-cyan-400">
            {stage.scaleText}
          </span>
          <button
            type="button"
            onClick={() => {
              if (zoom >= 100 && !autoZoom) {
                setZoom(0);
                setAutoZoom(true);
              } else {
                setAutoZoom((p) => !p);
              }
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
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
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-2.5 border-b border-border/70 px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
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
                  ? "border-cyan-500 bg-cyan-500/10 font-semibold text-cyan-600 dark:text-cyan-400"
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
            aria-label="যৌগিক পদার্থের ভেতরে জুম করুন"
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-muted accent-cyan-500"
          />
          <span className="w-10 shrink-0 text-right font-mono text-xs font-bold text-foreground">
            {toBanglaDigits(Math.round(zoom))}%
          </span>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="relative h-[290px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 sm:h-[340px]">
          <Canvas camera={{ position: [4.0, 2.8, 4.2], fov: 42 }} dpr={[1, 2]}>
            <color attach="background" args={["#060a14"]} />
            <ambientLight intensity={0.72} />
            <directionalLight position={[6, 8, 5]} intensity={1.4} color="#f8fafc" />
            <pointLight position={[-5, -2, -4]} intensity={0.85} color="#38bdf8" />
            <WaterCompoundScene zoom={zoom} />
            <OrbitControls enablePan={false} enableZoom={false} dampingFactor={0.08} />
          </Canvas>
          <div className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-md bg-slate-900/75 px-2 py-1 text-[10px] font-medium text-slate-300">
            মাউস/আঙুল দিয়ে ৩ডি-তে ঘুরিয়ে দেখো
          </div>
        </div>
        <p className="mt-3 rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {stage.desc}
        </p>
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" aria-hidden="true" />
            <span>১টি অক্সিজেন পরমাণু</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-slate-400 bg-slate-100" aria-hidden="true" />
            <span>২টি হাইড্রোজেন পরমাণু</span>
          </span>
        </div>
      </div>
    </div>
  );
}
