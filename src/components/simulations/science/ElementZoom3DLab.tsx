"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, RotateCcw, ZoomIn } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

const STAGES = [
  {
    id: "bar",
    label: "১. সোনার টুকরো (১×)",
    zoom: 0,
    scaleText: "১× (খালি চোখ)",
    title: "একটি খাঁটি সোনার টুকরো (মৌলিক পদার্থ)",
    desc: "খালি চোখে এটি চকচকে, নিরেট ও মসৃণ একটি সোনার খণ্ড। চলো জুম করে দেখি এর একদম ভেতরে কী আছে!",
  },
  {
    id: "surface",
    label: "২. কাছে (১০³×)",
    zoom: 42,
    scaleText: "১০³×",
    title: "পৃষ্ঠের কাছাকাছি — একই রঙের কণার স্তর ভেসে উঠছে",
    desc: "খোলস স্বচ্ছ হতে শুরু করেছে। লক্ষ করো — ভেতরে কোনো ভিন্ন রঙের কণা নেই!",
  },
  {
    id: "atoms",
    label: "৩. ভেতরের জগৎ (১০⁸×)",
    zoom: 88,
    scaleText: "১০⁸× (পরমাণু স্তর)",
    title: "সবগুলো কণাই হুবহু একই ধরনের সোনার পরমাণু!",
    desc: "যত গভীরেই জুম করো না কেন — শুধু একই রঙের ও একই আকারের সোনার পরমাণু ছাড়া অন্য কিছুই নেই! তাই সোনা একটি মৌলিক পদার্থ।",
  },
] as const;

function getStage(zoom: number) {
  if (zoom < 28) return STAGES[0];
  if (zoom < 68) return STAGES[1];
  return STAGES[2];
}

const GRID = 4;
const SPACING = 0.62;
const HALF = ((GRID - 1) * SPACING) / 2;

function GoldLatticeScene({ zoom }: { zoom: number }) {
  const { camera } = useThree();
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const tempObj = useMemo(() => new THREE.Object3D(), []);
  const dirRef = useRef(new THREE.Vector3(1, 0.72, 1.05).normalize());
  const currentDistRef = useRef(6.0);

  const targetDist = 6.0 - (zoom / 100) * 4.4;
  const outerOpacity = 1 - THREE.MathUtils.smoothstep(zoom, 18, 62);
  const atomReveal = THREE.MathUtils.smoothstep(zoom, 14, 58);

  const particles = useMemo(() => {
    const list: Array<{ x: number; y: number; z: number; phase: number }> = [];
    for (let ix = 0; ix < GRID; ix++) {
      for (let iy = 0; iy < GRID; iy++) {
        for (let iz = 0; iz < GRID; iz++) {
          list.push({
            x: ix * SPACING - HALF,
            y: iy * SPACING - HALF,
            z: iz * SPACING - HALF,
            phase: ix * 1.1 + iy * 1.6 + iz * 0.9,
          });
        }
      }
    }
    return list;
  }, []);

  const boxEdges = useMemo(() => {
    const box = new THREE.BoxGeometry(2.48, 2.48, 2.48);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => {
      boxEdges.dispose();
    };
  }, [boxEdges]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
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

    if (meshRef.current) {
      const vib = 0.015 + atomReveal * 0.015;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        tempObj.position.set(
          p.x + Math.sin(t * 5.2 + p.phase) * vib,
          p.y + Math.cos(t * 4.9 + p.phase) * vib,
          p.z + Math.sin(t * 4.6 + p.phase) * vib
        );
        tempObj.scale.setScalar(0.8 + atomReveal * 0.22);
        tempObj.updateMatrix();
        meshRef.current.setMatrixAt(i, tempObj.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Solid gold outer block */}
      {outerOpacity > 0.01 ? (
        <mesh>
          <boxGeometry args={[2.48, 2.48, 2.48]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#92400e"
            emissiveIntensity={0.22}
            metalness={0.78}
            roughness={0.24}
            transparent
            opacity={outerOpacity * 0.96}
            depthWrite={outerOpacity > 0.65}
          />
        </mesh>
      ) : null}

      {outerOpacity > 0.02 ? (
        <lineSegments geometry={boxEdges}>
          <lineBasicMaterial
            color="#fde68a"
            transparent
            opacity={outerOpacity * 0.9}
          />
        </lineSegments>
      ) : null}

      {/* Identical gold atoms inside */}
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, particles.length]}
        visible={zoom > 6}
      >
        <sphereGeometry args={[0.19, 20, 20]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#d97706"
          emissiveIntensity={0.38}
          metalness={0.62}
          roughness={0.22}
          transparent
          opacity={Math.max(0.08, atomReveal)}
        />
      </instancedMesh>

      {zoom >= 76 ? (
        <Html position={[0, 0.42, 0]} center style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-400/80 bg-slate-950/90 px-2.5 py-0.5 text-[11px] font-bold text-amber-300 shadow-lg">
            সবগুলোই একই সোনার পরমাণু!
          </div>
        </Html>
      ) : null}
    </group>
  );
}

export function ElementZoom3DLab() {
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
    <div className="my-6 overflow-hidden rounded-2xl border border-amber-500/35 bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-amber-500/6 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Three.js ৩ডি জুম · মৌলিক পদার্থ (খাঁটি সোনা)</span>
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {stage.title}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="rounded-lg bg-amber-500/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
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
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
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
                  ? "border-amber-500 bg-amber-500/10 font-semibold text-amber-600 dark:text-amber-400"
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
            aria-label="মৌলিক পদার্থের ভেতরে জুম করুন"
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-muted accent-amber-500"
          />
          <span className="w-10 shrink-0 text-right font-mono text-xs font-bold text-foreground">
            {toBanglaDigits(Math.round(zoom))}%
          </span>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="relative h-[290px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 sm:h-[340px]">
          <Canvas camera={{ position: [3.9, 2.8, 4.1], fov: 42 }} dpr={[1, 2]}>
            <color attach="background" args={["#070a12"]} />
            <ambientLight intensity={0.75} />
            <directionalLight position={[6, 8, 5]} intensity={1.5} color="#fffbeb" />
            <pointLight position={[-5, -2, -4]} intensity={0.85} color="#fbbf24" />
            <GoldLatticeScene zoom={zoom} />
            <OrbitControls enablePan={false} enableZoom={false} dampingFactor={0.08} />
          </Canvas>
          <div className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-md bg-slate-900/75 px-2 py-1 text-[10px] font-medium text-slate-300">
            মাউস/আঙুল দিয়ে ৩ডি-তে ঘুরিয়ে দেখো
          </div>
        </div>
        <p className="mt-3 rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {stage.desc}
        </p>
      </div>
    </div>
  );
}
