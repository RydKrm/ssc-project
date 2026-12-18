"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { toBanglaDigits } from "@/lib/utils";

const WORLD_SCALE = 0.085; // meters -> 3D scene units

function Projectile3DScene({
  v0,
  angleDeg,
  gravity,
  speed,
  isPlaying,
  showComplement,
}: {
  v0: number;
  angleDeg: number;
  gravity: number;
  speed: number;
  isPlaying: boolean;
  showComplement: boolean;
}) {
  const ballRef = useRef<THREE.Mesh>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const vxArrowRef = useRef<THREE.Group>(null);
  const vyArrowRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  const rad = (angleDeg * Math.PI) / 180;
  const vx0 = v0 * Math.cos(rad);
  const vy0 = v0 * Math.sin(rad);
  const totalTime = (2 * vy0) / gravity;
  const range = (v0 * v0 * Math.sin(2 * rad)) / gravity;

  const compRad = ((90 - angleDeg) * Math.PI) / 180;
  const cvx = v0 * Math.cos(compRad);
  const cvy = v0 * Math.sin(compRad);
  const compTime = (2 * cvy) / gravity;

  // Center the arc along X
  const xOffset = -(range * WORLD_SCALE) / 2;

  const mainPoints = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * totalTime;
      const x = vx0 * t * WORLD_SCALE + xOffset;
      const y = Math.max(0, (vy0 * t - 0.5 * gravity * t * t) * WORLD_SCALE);
      pts.push([x, y, 0]);
    }
    return pts;
  }, [totalTime, vx0, vy0, gravity, xOffset]);

  const compPoints = useMemo(() => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * compTime;
      const x = cvx * t * WORLD_SCALE + xOffset;
      const y = Math.max(0, (cvy * t - 0.5 * gravity * t * t) * WORLD_SCALE);
      pts.push([x, y, -0.35]);
    }
    return pts;
  }, [compTime, cvx, cvy, gravity, xOffset]);

  useFrame((_, delta) => {
    if (isPlaying) {
      timeRef.current += delta * speed;
      if (timeRef.current >= totalTime) {
        timeRef.current = 0;
      }
    }

    const t = Math.min(timeRef.current, totalTime);
    const x = vx0 * t * WORLD_SCALE + xOffset;
    const y = Math.max(0, (vy0 * t - 0.5 * gravity * t * t) * WORLD_SCALE);
    const vy = vy0 - gravity * t;

    if (ballRef.current) {
      ballRef.current.position.set(x, y + 0.16, 0);
    }
    if (shadowRef.current) {
      shadowRef.current.position.set(x, 0.02, 0);
    }
    if (vxArrowRef.current) {
      vxArrowRef.current.position.set(x, y + 0.16, 0);
      const len = Math.max(0.25, vx0 * 0.045);
      vxArrowRef.current.scale.set(len, 1, 1);
    }
    if (vyArrowRef.current) {
      vyArrowRef.current.position.set(x, y + 0.16, 0);
      const len = Math.abs(vy) * 0.045;
      vyArrowRef.current.visible = len > 0.06;
      vyArrowRef.current.scale.set(1, Math.max(0.1, len), 1);
      vyArrowRef.current.rotation.z = vy >= 0 ? 0 : Math.PI;
    }
  });

  const targetX = range * WORLD_SCALE + xOffset;

  return (
    <group>
      {/* Ground Plane & Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[18, 10]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>
      <gridHelper args={[16, 16, "#334155", "#1e293b"]} position={[0, 0, 0]} />

      {/* Launch & Landing Pads */}
      <mesh position={[xOffset, 0.04, 0]}>
        <cylinderGeometry args={[0.28, 0.34, 0.08, 24]} />
        <meshStandardMaterial color="#2563eb" emissive="#2563eb" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[targetX, 0.04, 0]}>
        <cylinderGeometry args={[0.32, 0.36, 0.08, 24]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.45} />
      </mesh>

      {/* Main 3D Trajectory */}
      <Line points={mainPoints} color="#3b82f6" lineWidth={3} />

      {/* Complementary Angle Arc */}
      {showComplement && angleDeg !== 45 ? (
        <Line
          points={compPoints}
          color="#a855f7"
          lineWidth={2}
          dashed
          dashSize={0.22}
          gapSize={0.14}
        />
      ) : null}

      {/* Constant-speed ground shadow */}
      <mesh ref={shadowRef} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.16, 20]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.85} />
      </mesh>

      {/* Projectile Sphere */}
      <mesh ref={ballRef}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#2563eb"
          emissiveIntensity={0.65}
          roughness={0.25}
        />
      </mesh>

      {/* vx 3D arrow (along +X) */}
      <group ref={vxArrowRef}>
        <mesh position={[0.5, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 1, 10]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
        <mesh position={[1.05, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.065, 0.16, 12]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
      </group>

      {/* vy 3D arrow (along ±Y) */}
      <group ref={vyArrowRef}>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1, 10]} />
          <meshBasicMaterial color="#f59e0b" />
        </mesh>
        <mesh position={[0, 1.05, 0]}>
          <coneGeometry args={[0.065, 0.16, 12]} />
          <meshBasicMaterial color="#f59e0b" />
        </mesh>
      </group>
    </group>
  );
}

export function Projectile3DLab() {
  const [v0, setV0] = useState(26);
  const [angleDeg, setAngleDeg] = useState(35);
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showComplement, setShowComplement] = useState(true);

  const g = 9.8;
  const rad = (angleDeg * Math.PI) / 180;
  const range = (v0 * v0 * Math.sin(2 * rad)) / g;
  const maxH = ((v0 * Math.sin(rad)) ** 2) / (2 * g);

  return (
    <SimulationFrame
      title="Three.js ৩ডি প্রাস গতি ও ছায়া প্রজেকশন ল্যাব"
      subtitle="৩ডি দৃশ্যে দেখুন কীভাবে মাটির ওপর সবুজ ছায়াটি সমবেগে (vₓ) চলে এবং θ ও (৯০°−θ) কোণ একই সবুজ লক্ষ্যে গিয়ে পড়ে!"
      badge="৩ডি সিমুলেশন · Three.js + React Three Fiber"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      speed={speed}
      onSpeedChange={setSpeed}
      telemetry={[
        { label: "নিক্ষেপণ কোণ (θ)", value: `${toBanglaDigits(angleDeg)}°`, highlight: true },
        { label: "পূরক কোণ (৯০°−θ)", value: `${toBanglaDigits(90 - angleDeg)}°` },
        { label: "সর্বোচ্চ উচ্চতা (Hₘₐₓ)", value: `${toBanglaDigits(maxH.toFixed(1))} m` },
        { label: "পাল্লা (R)", value: `${toBanglaDigits(range.toFixed(1))} m`, highlight: true },
      ]}
    >
      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr] lg:items-center">
        <div className="h-72 overflow-hidden rounded-xl border border-border bg-slate-950 sm:h-80">
          <Canvas camera={{ position: [0, 3.2, 7.6], fov: 44 }}>
            <ambientLight intensity={0.65} />
            <directionalLight position={[5, 8, 5]} intensity={1.4} />
            <Projectile3DScene
              v0={v0}
              angleDeg={angleDeg}
              gravity={g}
              speed={speed}
              isPlaying={isPlaying}
              showComplement={showComplement}
            />
            <OrbitControls enablePan={false} minDistance={4} maxDistance={14} />
          </Canvas>
        </div>

        <div className="space-y-4 rounded-xl border border-border bg-surface-muted/40 p-4">
          <p className="text-xs leading-relaxed text-muted">
            মাউস দিয়ে ৩ডি দৃশ্য ঘুরিয়ে দেখুন। নিচের সবুজ বৃত্তাকার ছায়াটি শুধু{" "}
            <strong className="text-emerald-600 dark:text-emerald-400">
              vₓ = v₀ cos θ
            </strong>{" "}
            সমবেগে চলে!
          </p>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">আদিবেগ (v₀)</span>
              <span className="font-mono text-accent">{toBanglaDigits(v0)} m/s</span>
            </div>
            <input
              type="range"
              min={16}
              max={34}
              step={1}
              value={v0}
              onChange={(e) => setV0(Number(e.target.value))}
              aria-label="৩ডি আদিবেগ"
              className="w-full accent-accent"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">নিক্ষেপণ কোণ (θ)</span>
              <span className="font-mono text-accent">{toBanglaDigits(angleDeg)}°</span>
            </div>
            <input
              type="range"
              min={15}
              max={75}
              step={1}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              aria-label="৩ডি নিক্ষেপণ কোণ"
              className="w-full accent-accent"
            />
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-foreground">
            <input
              type="checkbox"
              checked={showComplement}
              onChange={(e) => setShowComplement(e.target.checked)}
              className="accent-accent"
            />
            <span>বেগুনি পূরক কোণ (৯০° − θ) পথ দেখান</span>
          </label>
        </div>
      </div>
    </SimulationFrame>
  );
}
