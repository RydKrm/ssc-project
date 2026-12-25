"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

const ORBITS = [
  { r: 1.05, tilt: [Math.PI / 2 - 0.3, 0.2, 0] as [number, number, number], speed: 1.65, color: "#38bdf8", emissive: "#0284c7" },
  { r: 1.52, tilt: [0.55, -0.45, 0.3] as [number, number, number], speed: -1.15, color: "#34d399", emissive: "#059669" },
  { r: 1.98, tilt: [-0.5, 0.55, -0.28] as [number, number, number], speed: 0.85, color: "#c084fc", emissive: "#7e22ce" },
];

function OrbitBody({
  orbit,
  isPlaying,
  solarMode,
}: {
  orbit: (typeof ORBITS)[number];
  isPlaying: boolean;
  solarMode: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(0);

  useFrame((_, delta) => {
    if (isPlaying) angleRef.current += delta * orbit.speed;
    if (!meshRef.current) return;
    meshRef.current.position.set(
      Math.cos(angleRef.current) * orbit.r,
      Math.sin(angleRef.current) * orbit.r,
      0
    );
  });

  return (
    <group rotation={orbit.tilt}>
      <mesh>
        <torusGeometry args={[orbit.r, 0.02, 12, 84]} />
        <meshStandardMaterial
          color={orbit.color}
          emissive={orbit.emissive}
          emissiveIntensity={0.28}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh ref={meshRef}>
        <sphereGeometry args={[solarMode ? 0.16 : 0.135, 20, 20]} />
        <meshStandardMaterial
          color={orbit.color}
          emissive={orbit.emissive}
          emissiveIntensity={0.9}
          roughness={0.22}
        />
      </mesh>
    </group>
  );
}

function RutherfordScene({
  isPlaying,
  solarMode,
  targetDist,
}: {
  isPlaying: boolean;
  solarMode: boolean;
  targetDist: number;
}) {
  const { camera } = useThree();
  const dirRef = useRef(new THREE.Vector3(0.5, 1.35, 4.7).normalize());
  const distRef = useRef(targetDist);

  useFrame((_, delta) => {
    const len = camera.position.length();
    if (len > 0.01) dirRef.current.copy(camera.position).divideScalar(len);
    distRef.current = THREE.MathUtils.lerp(
      distRef.current,
      targetDist,
      Math.min(1, delta * 6.5)
    );
    camera.position.copy(dirRef.current).multiplyScalar(distRef.current);
  });

  return (
    <group>
      {/* Center Nucleus (or Sun in solar analogy mode) */}
      <mesh>
        <sphereGeometry args={[solarMode ? 0.44 : 0.34, 28, 28]} />
        <meshStandardMaterial
          color={solarMode ? "#f59e0b" : "#ef4444"}
          emissive={solarMode ? "#f59e0b" : "#dc2626"}
          emissiveIntensity={solarMode ? 0.95 : 0.75}
          roughness={0.25}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[solarMode ? 0.56 : 0.46, 20, 20]} />
        <meshStandardMaterial
          color={solarMode ? "#fde047" : "#fb7185"}
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </mesh>

      {ORBITS.map((orbit, idx) => (
        <OrbitBody
          key={idx}
          orbit={orbit}
          isPlaying={isPlaying}
          solarMode={solarMode}
        />
      ))}

      <Html position={[0, 0.72, 0]} center style={{ pointerEvents: "none" }}>
        <div className="whitespace-nowrap rounded-full border border-amber-400/70 bg-slate-950/88 px-2.5 py-0.5 text-[10.5px] font-bold text-amber-300">
          {solarMode ? "সূর্য (নিউক্লিয়াসের উপমা)" : "নিউক্লিয়াস (+)"}
        </div>
      </Html>

      <Html position={[1.5, -1.2, 0]} center style={{ pointerEvents: "none" }}>
        <div className="whitespace-nowrap rounded-full border border-sky-400/70 bg-slate-950/88 px-2.5 py-0.5 text-[10.5px] font-bold text-sky-300">
          {solarMode ? "গ্রহ (ইলেকট্রনের উপমা)" : "ইলেকট্রন (−)"}
        </div>
      </Html>
    </group>
  );
}

const DEFAULT_ZOOM = 50;
const DIST_FAR = 7.2;
const DIST_CLOSE = 2.2;

export function RutherfordModel3DLab() {
  const [solarMode, setSolarMode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);

  const targetDist = DIST_FAR - (zoom / 100) * (DIST_FAR - DIST_CLOSE);
  const zoomPct = Math.round(60 + (zoom / 100) * 140);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            Three.js ৩ডি অ্যানিমেশন · রাদারফোর্ডের সৌর মডেল
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {solarMode
              ? "সৌরজগতের সাথে তুলনা: সূর্য ↔ নিউক্লিয়াস, গ্রহ ↔ ইলেকট্রন"
              : "কেন্দ্রে ধনাত্মক নিউক্লিয়াস — চারপাশে ইলেকট্রনের ঘূর্ণন"}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0, z - 15))}
            aria-label="জুম আউট"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[40px] text-center font-mono text-[11px] font-semibold text-muted">
            {toBanglaDigits(zoomPct)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(100, z + 15))}
            aria-label="জুম ইন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(DEFAULT_ZOOM)}
            aria-label="রিসেট"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setSolarMode(false)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1 text-xs transition-colors",
            !solarMode
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          রাদারফোর্ড পরমাণু মডেল
        </button>
        <button
          type="button"
          onClick={() => setSolarMode(true)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1 text-xs transition-colors",
            solarMode
              ? "border-amber-500 bg-amber-500/10 font-semibold text-amber-600 dark:text-amber-400"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          সৌরজগতের সাথে তুলনা দেখো
        </button>
      </div>

      <div className="p-3 sm:p-4">
        <div className="relative h-[290px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 sm:h-[340px]">
          <Canvas camera={{ position: [0.5, 1.35, 4.7], fov: 40 }} dpr={[1, 2]}>
            <color attach="background" args={["#060a14"]} />
            <ambientLight intensity={0.75} />
            <directionalLight position={[6, 8, 5]} intensity={1.35} color="#f8fafc" />
            <pointLight position={[-5, -3, -4]} intensity={0.8} color="#38bdf8" />
            <RutherfordScene
              isPlaying={isPlaying}
              solarMode={solarMode}
              targetDist={targetDist}
            />
            <OrbitControls enablePan={false} enableZoom={false} dampingFactor={0.08} />
          </Canvas>
          <div className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-md bg-slate-900/80 px-2 py-1 text-[10px] font-medium text-slate-300">
            মাউস/আঙুল দিয়ে ৩৬০° ঘোরাও
          </div>
        </div>
        <p className="mt-3 rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium text-muted">
          কেন্দ্রের ধনাত্মক নিউক্লিয়াসের <strong>স্থির-বৈদ্যুতিক আকর্ষণ বল</strong> এবং ঘূর্ণনের <strong>কেন্দ্রমুখী বলের</strong> ভারসাম্যে ইলেকট্রনগুলো কক্ষপথে ঘোরে বলে রাদারফোর্ড ধারণা দিয়েছিলেন।
        </p>
      </div>
    </div>
  );
}
