"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Zap } from "lucide-react";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { cn, toBanglaDigits } from "@/lib/utils";

const ORBIT_RADII = [1.15, 1.85, 2.55, 3.25];

const JUMP_PRESETS = [
  { id: "h-alpha", label: "n=৩ → n=২ (লাল)", ni: 3, nf: 2, color: "#ef4444" },
  { id: "h-beta", label: "n=৪ → n=২ (সবুজ-নীল)", ni: 4, nf: 2, color: "#06b6d4" },
  { id: "lyman", label: "n=২ → n=১ (UV)", ni: 2, nf: 1, color: "#a855f7" },
  { id: "excite", label: "n=১ → n=৩ (শোষণ)", ni: 1, nf: 3, color: "#f59e0b" },
];

const ELEMENTS_3D = [
  { symbol: "H", name: "হাইড্রোজেন (১)", shells: [1] },
  { symbol: "He", name: "হিলিয়াম (২)", shells: [2] },
  { symbol: "C", name: "কার্বন (২, ৪)", shells: [2, 4] },
  { symbol: "Ne", name: "নিয়ন (২, ৮)", shells: [2, 8] },
];

function NucleusCluster({ protons }: { protons: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
      groupRef.current.rotation.x += delta * 0.2;
    }
  });

  if (protons === 1) {
    return (
      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[0.32, 24, 24]} />
          <meshStandardMaterial
            color="#ef4444"
            emissive="#ef4444"
            emissiveIntensity={0.45}
            roughness={0.3}
          />
        </mesh>
      </group>
    );
  }

  const count = Math.min(8, protons);
  return (
    <group ref={groupRef}>
      {Array.from({ length: count }).map((_, idx) => {
        const phi = (idx / count) * Math.PI * 2;
        const yOff = idx % 2 === 0 ? 0.14 : -0.14;
        const isProton = idx % 2 === 0;
        return (
          <mesh
            key={idx}
            position={[Math.cos(phi) * 0.2, yOff, Math.sin(phi) * 0.2]}
          >
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial
              color={isProton ? "#ef4444" : "#94a3b8"}
              emissive={isProton ? "#ef4444" : "#334155"}
              emissiveIntensity={0.3}
              roughness={0.35}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Hydrogen3DScene({
  targetShell,
  photonTrigger,
  photonColor,
  isEmission,
  speed,
  isPlaying,
}: {
  targetShell: number;
  photonTrigger: number;
  photonColor: string;
  isEmission: boolean;
  speed: number;
  isPlaying: boolean;
}) {
  const electronRef = useRef<THREE.Mesh>(null);
  const photonRef = useRef<THREE.Mesh>(null);
  const radiusRef = useRef(ORBIT_RADII[targetShell - 1] ?? 1.85);
  const angleRef = useRef(0);
  const photonTimerRef = useRef(0);
  const lastTriggerRef = useRef(photonTrigger);

  useFrame((_, delta) => {
    if (lastTriggerRef.current !== photonTrigger) {
      lastTriggerRef.current = photonTrigger;
      photonTimerRef.current = 1.0;
    }

    const desiredR = ORBIT_RADII[targetShell - 1] ?? 1.85;
    radiusRef.current = THREE.MathUtils.lerp(
      radiusRef.current,
      desiredR,
      Math.min(1, delta * 5.5)
    );

    if (isPlaying) {
      // Inner shells orbit faster (Bohr velocity v ∝ 1/n)
      const angularVel = (2.4 / targetShell) * speed;
      angleRef.current += delta * angularVel;
    }

    const r = radiusRef.current;
    const ex = Math.cos(angleRef.current) * r;
    const ez = Math.sin(angleRef.current) * r;

    if (electronRef.current) {
      electronRef.current.position.set(ex, 0, ez);
    }

    if (photonRef.current) {
      if (photonTimerRef.current > 0) {
        photonTimerRef.current = Math.max(0, photonTimerRef.current - delta * 0.75);
        const progress = 1 - photonTimerRef.current;
        const dist = isEmission
          ? r + progress * 3.8
          : 4.5 - progress * (4.5 - r);
        photonRef.current.visible = true;
        photonRef.current.position.set(
          Math.cos(angleRef.current) * dist,
          Math.sin(progress * Math.PI * 6) * 0.18,
          Math.sin(angleRef.current) * dist
        );
        const s = isEmission ? 1 - progress * 0.4 : 0.7 + progress * 0.4;
        photonRef.current.scale.setScalar(s);
      } else {
        photonRef.current.visible = false;
      }
    }
  });

  return (
    <group rotation={[0.32, 0, 0.1]}>
      <NucleusCluster protons={1} />

      {/* 4 Bohr Shells */}
      {ORBIT_RADII.map((r, idx) => {
        const isCurrent = idx + 1 === targetShell;
        return (
          <mesh key={r} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, isCurrent ? 0.032 : 0.014, 16, 96]} />
            <meshStandardMaterial
              color={isCurrent ? photonColor : "#64748b"}
              emissive={isCurrent ? photonColor : "#000000"}
              emissiveIntensity={isCurrent ? 0.55 : 0}
              transparent
              opacity={isCurrent ? 0.95 : 0.35}
            />
          </mesh>
        );
      })}

      {/* Electron */}
      <mesh ref={electronRef}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#60a5fa"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* Emitted/Absorbed 3D Photon */}
      <mesh ref={photonRef} visible={false}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial
          color={photonColor}
          emissive={photonColor}
          emissiveIntensity={1.6}
        />
      </mesh>
    </group>
  );
}

function MultiElement3DScene({
  shells,
  speed,
  isPlaying,
}: {
  shells: number[];
  speed: number;
  isPlaying: boolean;
}) {
  const ringRefs = useRef<Array<THREE.Group | null>>([]);
  const totalZ = shells.reduce((a, b) => a + b, 0);

  useFrame((_, delta) => {
    if (!isPlaying) return;
    ringRefs.current.forEach((grp, idx) => {
      if (grp) {
        grp.rotation.y += delta * (1.5 / (idx + 1)) * speed * (idx % 2 === 0 ? 1 : -1);
      }
    });
  });

  return (
    <group>
      <NucleusCluster protons={totalZ} />
      {shells.map((count, sIdx) => {
        const r = ORBIT_RADII[sIdx] ?? 1.85;
        const tiltX = sIdx === 0 ? 0.35 : -0.45;
        const tiltZ = sIdx === 0 ? 0.18 : -0.28;
        return (
          <group key={sIdx} rotation={[tiltX, 0, tiltZ]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[r, 0.02, 14, 80]} />
              <meshStandardMaterial color="#64748b" transparent opacity={0.45} />
            </mesh>
            <group
              ref={(el) => {
                ringRefs.current[sIdx] = el;
              }}
            >
              {Array.from({ length: count }).map((_, eIdx) => {
                const theta = (eIdx / count) * Math.PI * 2;
                return (
                  <mesh
                    key={eIdx}
                    position={[Math.cos(theta) * r, 0, Math.sin(theta) * r]}
                  >
                    <sphereGeometry args={[0.14, 16, 16]} />
                    <meshStandardMaterial
                      color={sIdx === 0 ? "#3b82f6" : "#10b981"}
                      emissive={sIdx === 0 ? "#3b82f6" : "#10b981"}
                      emissiveIntensity={0.45}
                    />
                  </mesh>
                );
              })}
            </group>
          </group>
        );
      })}
    </group>
  );
}

export function BohrAtom3DLab() {
  const [mode, setMode] = useState<"hydrogen" | "elements">("hydrogen");
  const [preset, setPreset] = useState(JUMP_PRESETS[0]);
  const [activeShell, setActiveShell] = useState(2);
  const [photonTrigger, setPhotonTrigger] = useState(1);
  const [selectedEl, setSelectedEl] = useState(ELEMENTS_3D[2]); // Carbon default
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);

  function triggerJump(nextPreset: (typeof JUMP_PRESETS)[number]) {
    setPreset(nextPreset);
    setActiveShell(nextPreset.ni);
    window.setTimeout(() => {
      setActiveShell(nextPreset.nf);
      setPhotonTrigger((c) => c + 1);
    }, 220);
  }

  return (
    <SimulationFrame
      title="Three.js ৩ডি বোর পরমাণু ও কোয়ান্টাম লাফ"
      subtitle="মাউস বা আঙুল দিয়ে ৩ডি পরমাণুটিকে চারদিকে ঘুরিয়ে দেখুন — ভেতরের কক্ষপথে ইলেকট্রন দ্রুত ঘোরে এবং লাফ দিলে ৩ডি ফোটন বের হয়।"
      badge="৩ডি সিমুলেশন · Three.js + React Three Fiber"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      speed={speed}
      onSpeedChange={setSpeed}
      telemetry={
        mode === "hydrogen"
          ? [
              { label: "৩ডি মডেল", value: "হাইড্রোজেন (H)", highlight: true },
              { label: "বর্তমান কক্ষপথ", value: `n = ${toBanglaDigits(activeShell)}` },
              { label: "লাফ প্রিসেট", value: preset.label, highlight: true },
            ]
          : [
              { label: "৩ডি মৌল", value: selectedEl.name, highlight: true },
              { label: "শেল বিন্যাস", value: selectedEl.shells.map((s) => toBanglaDigits(s)).join(" , ") },
              { label: "নিয়ন্ত্রণ", value: "ড্র্যাগ করে ঘোরান · স্ক্রল করে জুম" },
            ]
      }
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-border bg-surface-muted/60 p-1 text-xs">
          <button
            type="button"
            onClick={() => setMode("hydrogen")}
            className={cn(
              "rounded-lg px-3 py-1.5 font-medium transition-colors",
              mode === "hydrogen"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            ৩ডি কোয়ান্টাম লাফ (H)
          </button>
          <button
            type="button"
            onClick={() => setMode("elements")}
            className={cn(
              "rounded-lg px-3 py-1.5 font-medium transition-colors",
              mode === "elements"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            ৩ডি মৌল ও শেল (H, He, C, Ne)
          </button>
        </div>
        <span className="text-[11px] text-subtle">
          মাউস দিয়ে ঘোরান (Orbit) · স্ক্রল করে জুম করুন
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div className="h-72 overflow-hidden rounded-xl border border-border bg-slate-950 sm:h-80">
          <Canvas camera={{ position: [0, 3.2, 6.2], fov: 45 }}>
            <ambientLight intensity={0.55} />
            <pointLight position={[6, 6, 6]} intensity={75} />
            <pointLight position={[-5, -4, -4]} intensity={25} color="#60a5fa" />
            {mode === "hydrogen" ? (
              <Hydrogen3DScene
                targetShell={activeShell}
                photonTrigger={photonTrigger}
                photonColor={preset.color}
                isEmission={preset.ni > preset.nf}
                speed={speed}
                isPlaying={isPlaying}
              />
            ) : (
              <MultiElement3DScene
                shells={selectedEl.shells}
                speed={speed}
                isPlaying={isPlaying}
              />
            )}
            <OrbitControls enablePan={false} minDistance={3.2} maxDistance={10} />
          </Canvas>
        </div>

        {mode === "hydrogen" ? (
          <div className="space-y-3 rounded-xl border border-border bg-surface-muted/40 p-4">
            <p className="text-xs leading-relaxed text-muted">
              যেকোনো একটি শক্তিস্তর লাফে ক্লিক করে দেখুন ত্রিমাত্রিক কক্ষপথে
              ইলেকট্রন কীভাবে স্তর পাল্টায় এবং ফোটন ছোড়ে:
            </p>
            <div className="flex flex-col gap-2">
              {JUMP_PRESETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => triggerJump(item)}
                  className={cn(
                    "inline-flex items-center justify-between rounded-xl border px-3 py-2 text-xs transition-colors",
                    preset.id === item.id
                      ? "border-accent bg-accent/10 font-semibold text-accent"
                      : "border-border bg-surface text-foreground hover:border-border-strong"
                  )}
                >
                  <span>{item.label}</span>
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3 rounded-xl border border-border bg-surface-muted/40 p-4">
            <p className="text-xs leading-relaxed text-muted">
              ৩ডি শেল ও নিউক্লিয়াসের প্রোটন-নিউট্রন ক্লাস্টার দেখতে মৌল বাছাই করুন:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {ELEMENTS_3D.map((el) => (
                <button
                  key={el.symbol}
                  type="button"
                  onClick={() => setSelectedEl(el)}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-xs transition-colors",
                    selectedEl.symbol === el.symbol
                      ? "border-accent bg-accent/10 font-semibold text-accent"
                      : "border-border bg-surface text-foreground hover:border-border-strong"
                  )}
                >
                  {el.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </SimulationFrame>
  );
}
