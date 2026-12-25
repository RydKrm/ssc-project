"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

type FocusParticle = "all" | "electron" | "proton" | "neutron";

interface AtomPreset {
  id: string;
  label: string;
  protons: number;
  neutrons: number;
  shells: number[];
}

const ATOM_PRESETS: AtomPreset[] = [
  { id: "h", label: "হাইড্রোজেন (H)", protons: 1, neutrons: 0, shells: [1] },
  { id: "he", label: "হিলিয়াম (He)", protons: 2, neutrons: 2, shells: [2] },
  { id: "li", label: "লিথিয়াম (Li)", protons: 3, neutrons: 4, shells: [2, 1] },
  { id: "c", label: "কার্বন (C)", protons: 6, neutrons: 6, shells: [2, 4] },
  { id: "o", label: "অক্সিজেন (O)", protons: 8, neutrons: 8, shells: [2, 6] },
  { id: "ne", label: "নিয়ন (Ne)", protons: 10, neutrons: 10, shells: [2, 8] },
  { id: "na", label: "সোডিয়াম (Na)", protons: 11, neutrons: 12, shells: [2, 8, 1] },
];

const PARTICLE_INFO: Record<
  FocusParticle,
  {
    tab: string;
    title: string;
    location: string;
    charge: string;
    relMass: string;
    note: string;
    accent: string;
  }
> = {
  all: {
    tab: "সবগুলো দেখুন",
    title: "৩ডি পরমাণু: কেন্দ্রে নিউক্লিয়াস, চারপাশে ঘূর্ণায়মান ইলেকট্রন",
    location: "কেন্দ্র (p⁺, n⁰) + কক্ষপথ (e⁻)",
    charge: "মোট চার্জ = ০ (নিরপেক্ষ)",
    relMass: "প্রায় সব ভরই কেন্দ্রে!",
    note: "মাউস বা আঙুল দিয়ে পরমাণুটিকে ৩৬০° ঘুরিয়ে দেখো — প্রোটন ও নিউট্রন কেন্দ্রে জমাট বেঁধে আছে, আর ইলেকট্রনগুলো ত্রিমাত্রিক কক্ষপথে ঘুরছে!",
    accent: "#3b82f6",
  },
  electron: {
    tab: "ইলেকট্রন (e⁻)",
    title: "ইলেকট্রন থাকে নিউক্লিয়াসের বাইরে — ৩ডি কক্ষপথে অবিরাম ঘোরে!",
    location: "নিউক্লিয়াসের বাইরে (শক্তিস্তর)",
    charge: "ঋণাত্মক (−১)",
    relMass: "প্রায় ১/১৮৩৬ (অতি নগণ্য)",
    note: "ইলেকট্রন অত্যন্ত হালকা হলেও পরমাণুর প্রায় পুরো আয়তন জুড়ে এর কক্ষপথ বিস্তৃত — রাসায়নিক বিক্রিয়ায় এর ভূমিকাই সবচেয়ে বড়!",
    accent: "#38bdf8",
  },
  proton: {
    tab: "প্রোটন (p⁺)",
    title: "প্রোটন থাকে পরমাণুর একদম কেন্দ্র বা নিউক্লিয়াসে!",
    location: "কেন্দ্রের নিউক্লিয়াসের ভেতরে",
    charge: "ধনাত্মক (+১)",
    relMass: "১ একক (ভারী কণা)",
    note: "কোনো মৌলের আসল পরিচয় ঠিক করে তার প্রোটন সংখ্যা! যেমন: ২টি প্রোটন মানেই হিলিয়াম, ৬টি প্রোটন মানেই কার্বন।",
    accent: "#ef4444",
  },
  neutron: {
    tab: "নিউট্রন (n⁰)",
    title: "নিউট্রন থাকে নিউক্লিয়াসের ভেতরে প্রোটনের সাথেই!",
    location: "কেন্দ্রের নিউক্লিয়াসের ভেতরে",
    charge: "চার্জহীন (০ / নিরপেক্ষ)",
    relMass: "১ একক (প্রায় প্রোটনের সমান)",
    note: "নিউট্রনের কোনো চার্জ নেই — এটি প্রোটনগুলোর বিকর্ষণ সামলে নিউক্লিয়াসকে স্থায়ী রাখে এবং পরমাণুর ভরে বড় অবদান রাখে।",
    accent: "#94a3b8",
  },
};

interface Nucleon {
  pos: [number, number, number];
  kind: "p" | "n";
}

function buildNucleus3D(protons: number, neutrons: number): Nucleon[] {
  const total = protons + neutrons;
  const list: Nucleon[] = [];
  let pLeft = protons;
  let nLeft = neutrons;

  for (let i = 0; i < total; i++) {
    const pickP = (i % 2 === 0 && pLeft > 0) || nLeft === 0;
    const kind: "p" | "n" = pickP ? "p" : "n";
    if (pickP) pLeft -= 1;
    else nLeft -= 1;

    // Distribute nicely inside a tight 3D sphere using golden-spiral packing
    const t = total === 1 ? 0 : i / (total - 1);
    const y = 1 - t * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * 2.3999632; // golden angle
    const r = total <= 1 ? 0 : total <= 4 ? 0.22 : total <= 12 ? 0.31 : 0.38;
    list.push({
      pos: [
        Math.cos(theta) * radiusAtY * r,
        y * r * 0.88,
        Math.sin(theta) * radiusAtY * r,
      ],
      kind,
    });
  }
  return list;
}

const SHELL_TILTS: Array<[number, number, number]> = [
  [Math.PI / 2 - 0.34, 0.2, 0],
  [0.54, -0.44, 0.32],
  [-0.48, 0.58, -0.28],
];
const SHELL_RADII = [1.08, 1.54, 2.0];
const SHELL_SPEEDS = [1.65, -1.1, 0.78];
const SHELL_STYLES = [
  { name: "K (১ম)", ring: "#38bdf8", emissive: "#0284c7", dotClass: "bg-sky-400" },
  { name: "L (২য়)", ring: "#34d399", emissive: "#059669", dotClass: "bg-emerald-400" },
  { name: "M (৩য়)", ring: "#c084fc", emissive: "#7e22ce", dotClass: "bg-purple-400" },
] as const;

function ElectronOrbital3D({
  shellIdx,
  count,
  isPlaying,
  dimmed,
  emphasized,
}: {
  shellIdx: number;
  count: number;
  isPlaying: boolean;
  dimmed: boolean;
  emphasized: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const electronRefs = useRef<Array<THREE.Mesh | null>>([]);
  const angleRef = useRef(0);
  const radius = SHELL_RADII[shellIdx] ?? 2.0;
  const tilt = SHELL_TILTS[shellIdx] ?? [0.4, 0, 0];
  const speed = SHELL_SPEEDS[shellIdx] ?? 0.78;
  const shellStyle = SHELL_STYLES[shellIdx] ?? SHELL_STYLES[0];

  useFrame((_, delta) => {
    if (isPlaying) {
      angleRef.current += delta * speed;
    }
    for (let i = 0; i < count; i++) {
      const mesh = electronRefs.current[i];
      if (!mesh) continue;
      const a = angleRef.current + (i / count) * Math.PI * 2;
      mesh.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    }
  });

  return (
    <group ref={groupRef} rotation={tilt}>
      {/* 3D Orbit ring (color-coded per shell: K, L, M) */}
      <mesh>
        <torusGeometry args={[radius, emphasized ? 0.032 : 0.022, 12, 84]} />
        <meshStandardMaterial
          color={shellStyle.ring}
          emissive={shellStyle.emissive}
          emissiveIntensity={emphasized ? 0.85 : 0.28}
          transparent
          opacity={dimmed ? 0.14 : emphasized ? 0.96 : 0.78}
        />
      </mesh>

      {/* Orbiting electrons matching their shell color */}
      {Array.from({ length: count }).map((_, eIdx) => (
        <mesh
          key={eIdx}
          ref={(el) => {
            electronRefs.current[eIdx] = el;
          }}
        >
          <sphereGeometry args={[emphasized ? 0.175 : 0.14, 20, 20]} />
          <meshStandardMaterial
            color={shellStyle.ring}
            emissive={shellStyle.emissive}
            emissiveIntensity={emphasized ? 1.25 : 0.75}
            roughness={0.2}
            transparent
            opacity={dimmed ? 0.15 : 1}
          />
        </mesh>
      ))}
    </group>
  );
}

function Atom3DScene({
  atom,
  focus,
  isPlaying,
  targetDist,
}: {
  atom: AtomPreset;
  focus: FocusParticle;
  isPlaying: boolean;
  targetDist: number;
}) {
  const { camera } = useThree();
  const nucleusRef = useRef<THREE.Group>(null);
  const dirRef = useRef(new THREE.Vector3(0.55, 1.38, 4.75).normalize());
  const currentDistRef = useRef(targetDist);
  const nucleons = useMemo(
    () => buildNucleus3D(atom.protons, atom.neutrons),
    [atom.protons, atom.neutrons]
  );

  const isElectronDim = focus !== "all" && focus !== "electron";
  const isProtonDim = focus !== "all" && focus !== "proton";
  const isNeutronDim = focus !== "all" && focus !== "neutron";
  const isNucleusFocus = focus === "proton" || focus === "neutron";

  useFrame((_, delta) => {
    const len = camera.position.length();
    if (len > 0.01) {
      dirRef.current.copy(camera.position).divideScalar(len);
    }
    currentDistRef.current = THREE.MathUtils.lerp(
      currentDistRef.current,
      targetDist,
      Math.min(1, delta * 6.5)
    );
    camera.position.copy(dirRef.current).multiplyScalar(currentDistRef.current);

    if (nucleusRef.current && isPlaying) {
      nucleusRef.current.rotation.y += delta * 0.35;
      nucleusRef.current.rotation.x += delta * 0.16;
    }
  });

  return (
    <group>
      {/* Nucleus cluster */}
      <group ref={nucleusRef}>
        {nucleons.map((nuc, idx) => {
          const isProton = nuc.kind === "p";
          const dimmed = isProton ? isProtonDim : isNeutronDim;
          const emphasized = focus === (isProton ? "proton" : "neutron");

          return (
            <mesh key={idx} position={nuc.pos}>
              <sphereGeometry args={[emphasized ? 0.25 : 0.22, 20, 20]} />
              <meshStandardMaterial
                color={isProton ? "#ef4444" : "#94a3b8"}
                emissive={isProton ? "#dc2626" : "#475569"}
                emissiveIntensity={emphasized ? 0.95 : 0.28}
                roughness={0.28}
                metalness={0.12}
                transparent
                opacity={dimmed ? 0.18 : 1}
              />
            </mesh>
          );
        })}
      </group>

      {/* Subtle golden sphere outlining the nucleus */}
      <mesh>
        <sphereGeometry
          args={[
            atom.protons + atom.neutrons <= 4
              ? 0.48
              : atom.protons + atom.neutrons <= 12
                ? 0.6
                : 0.7,
            24,
            24,
          ]}
        />
        <meshStandardMaterial
          color="#fbbf24"
          transparent
          opacity={isNucleusFocus ? 0.18 : isElectronDim ? 0.04 : 0.09}
          depthWrite={false}
        />
      </mesh>

      {/* 3D electron orbitals */}
      {atom.shells.map((count, shellIdx) => (
        <ElectronOrbital3D
          key={`${atom.id}-${shellIdx}`}
          shellIdx={shellIdx}
          count={count}
          isPlaying={isPlaying}
          dimmed={isElectronDim}
          emphasized={focus === "electron"}
        />
      ))}

      {/* Clean floating 3D HTML labels */}
      {focus === "electron" ? (
        <Html
          position={[0, (SHELL_RADII[atom.shells.length - 1] ?? 1.54) * 0.92, 0]}
          center
          style={{ pointerEvents: "none" }}
        >
          <div className="whitespace-nowrap rounded-full border border-sky-400/80 bg-slate-950/90 px-2.5 py-0.5 text-[11px] font-bold text-sky-300 shadow-lg">
            ইলেকট্রন (−): বাইরে কক্ষপথে ঘোরে!
          </div>
        </Html>
      ) : null}

      {focus === "proton" ? (
        <Html position={[0, 0.92, 0]} center style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-rose-400/80 bg-slate-950/90 px-2.5 py-0.5 text-[11px] font-bold text-rose-300 shadow-lg">
            প্রোটন (+): কেন্দ্রের নিউক্লিয়াসে!
          </div>
        </Html>
      ) : null}

      {focus === "neutron" ? (
        <Html position={[0, 0.92, 0]} center style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-slate-300/80 bg-slate-950/90 px-2.5 py-0.5 text-[11px] font-bold text-slate-200 shadow-lg">
            নিউট্রন (০): নিউক্লিয়াসে প্রোটনের সাথে!
          </div>
        </Html>
      ) : null}
    </group>
  );
}

const DEFAULT_ZOOM = 50; // 0 (far) .. 100 (very close to nucleus)
const DIST_FAR = 7.4;
const DIST_CLOSE = 2.05;

export function AtomParticlesLocation3DLab() {
  const [presetId, setPresetId] = useState("c");
  const [focus, setFocus] = useState<FocusParticle>("all");
  const [isPlaying, setIsPlaying] = useState(true);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);

  const atom = ATOM_PRESETS.find((p) => p.id === presetId) ?? ATOM_PRESETS[3];
  const info = PARTICLE_INFO[focus];
  const targetDist = DIST_FAR - (zoom / 100) * (DIST_FAR - DIST_CLOSE);
  const zoomScalePct = Math.round(60 + (zoom / 100) * 140);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            Three.js ৩ডি অ্যানিমেশন · পরমাণুর ভেতরে কণাদের অবস্থান
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {info.title}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={zoom <= 0}
            onClick={() => setZoom((z) => Math.max(0, z - 15))}
            aria-label="জুম আউট করুন"
            title="জুম আউট"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[42px] text-center font-mono text-[11px] font-semibold text-muted">
            {toBanglaDigits(zoomScalePct)}%
          </span>
          <button
            type="button"
            disabled={zoom >= 100}
            onClick={() => setZoom((z) => Math.min(100, z + 15))}
            aria-label="জুম ইন করুন"
            title="জুম ইন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(DEFAULT_ZOOM)}
            aria-label="জুম রিসেট করুন"
            title="জুম রিসেট"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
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

      {/* Controls */}
      <div className="space-y-2.5 border-b border-border/70 px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PARTICLE_INFO) as FocusParticle[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFocus(k)}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                focus === k
                  ? "border-accent bg-accent/10 font-semibold text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {PARTICLE_INFO[k].tab}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-subtle">
              মৌল বদলে দেখো:
            </span>
            {ATOM_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetId(p.id)}
                className={cn(
                  "cursor-pointer rounded-md border px-2 py-0.5 text-[11px] transition-colors",
                  presetId === p.id
                    ? "border-foreground/40 bg-surface-muted font-semibold text-foreground"
                    : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-[11px] text-subtle">
            p⁺: {toBanglaDigits(atom.protons)} · n⁰:{" "}
            {toBanglaDigits(atom.neutrons)} · e⁻:{" "}
            {toBanglaDigits(atom.protons)}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="shrink-0 text-[11px] font-medium text-subtle">
            জুম:
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            aria-label="৩ডি পরমাণু জুম ইন বা আউট করুন"
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-muted accent-blue-600"
          />
          <span className="w-10 shrink-0 text-right font-mono text-[11px] font-semibold text-foreground">
            {toBanglaDigits(zoomScalePct)}%
          </span>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="space-y-3 p-3 sm:p-4">
        <div className="relative h-[310px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 sm:h-[370px]">
          <Canvas camera={{ position: [0.55, 1.38, 4.75], fov: 40 }} dpr={[1, 2]}>
            <color attach="background" args={["#060a14"]} />
            <ambientLight intensity={0.72} />
            <directionalLight position={[6, 8, 6]} intensity={1.35} color="#f8fafc" />
            <pointLight position={[-5, -3, -4]} intensity={0.85} color="#38bdf8" />
            <pointLight position={[3, 2, -5]} intensity={0.5} color="#ef4444" />
            <Atom3DScene
              atom={atom}
              focus={focus}
              isPlaying={isPlaying}
              targetDist={targetDist}
            />
            <OrbitControls enablePan={false} enableZoom={false} dampingFactor={0.08} />
          </Canvas>

          {/* Subtle legend inside viewport */}
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 flex flex-wrap gap-2 rounded-lg bg-slate-900/80 px-2.5 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-sm">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-red-500" /> প্রোটন (+)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-slate-400" /> নিউট্রন (০)
            </span>
            {atom.shells.map((count, sIdx) => {
              const st = SHELL_STYLES[sIdx] ?? SHELL_STYLES[0];
              return (
                <span key={st.name} className="inline-flex items-center gap-1">
                  <span className={cn("h-2 w-2 rounded-full", st.dotClass)} />
                  {st.name}: {toBanglaDigits(count)}e⁻
                </span>
              );
            })}
          </div>

          <div className="pointer-events-none absolute right-2.5 bottom-2.5 hidden rounded-md bg-slate-900/80 px-2 py-1 text-[10px] font-medium text-slate-300 backdrop-blur-sm sm:block">
            মাউস/আঙুল দিয়ে ৩৬০° ঘোরাও
          </div>
        </div>

        {/* Info cards */}
        <div className="grid gap-2 text-center text-xs sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">অবস্থান</div>
            <div className="font-semibold text-foreground">{info.location}</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">চার্জ (আধান)</div>
            <div className="font-semibold" style={{ color: info.accent }}>
              {info.charge}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আপেক্ষিক ভর</div>
            <div className="font-semibold text-foreground">{info.relMass}</div>
          </div>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/40 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {info.note}
        </p>
      </div>
    </div>
  );
}
