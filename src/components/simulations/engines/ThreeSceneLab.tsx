"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { Mesh } from "three";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { toBanglaDigits } from "@/lib/utils";

function AtomCore({
  orbitSpeed,
  wireframe,
  isPlaying,
}: {
  orbitSpeed: number;
  wireframe: boolean;
  isPlaying: boolean;
}) {
  const electron1Ref = useRef<Mesh>(null);
  const electron2Ref = useRef<Mesh>(null);

  useFrame((state) => {
    if (!isPlaying) return;
    const t = state.clock.getElapsedTime() * orbitSpeed;
    if (electron1Ref.current) {
      electron1Ref.current.position.set(
        Math.cos(t) * 1.9,
        Math.sin(t) * 0.45,
        Math.sin(t) * 1.9
      );
    }
    if (electron2Ref.current) {
      electron2Ref.current.position.set(
        Math.cos(t * 1.35 + Math.PI) * 2.5,
        Math.cos(t * 1.35) * 1.2,
        Math.sin(t * 1.35 + Math.PI) * 2.5
      );
    }
  });

  return (
    <group>
      {/* Nucleus */}
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial
          color="#ef4444"
          roughness={0.35}
          metalness={0.15}
          wireframe={wireframe}
        />
      </mesh>

      {/* Orbital Ring 1 */}
      <mesh rotation={[Math.PI / 2 - 0.23, 0, 0]}>
        <torusGeometry args={[1.9, 0.025, 16, 80]} />
        <meshStandardMaterial color="#64748b" transparent opacity={0.55} />
      </mesh>

      {/* Orbital Ring 2 */}
      <mesh rotation={[0.45, 0.4, 0]}>
        <torusGeometry args={[2.5, 0.025, 16, 80]} />
        <meshStandardMaterial color="#64748b" transparent opacity={0.45} />
      </mesh>

      {/* Electron 1 */}
      <mesh ref={electron1Ref}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshStandardMaterial color="#2563eb" emissive="#2563eb" emissiveIntensity={0.35} />
      </mesh>

      {/* Electron 2 */}
      <mesh ref={electron2Ref}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

export function ThreeSceneLab() {
  const [orbitSpeed, setOrbitSpeed] = useState(1.2);
  const [lightIntensity, setLightIntensity] = useState(1.4);
  const [wireframe, setWireframe] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <SimulationFrame
      title="Three.js + React Three Fiber ৩ডি বিজ্ঞান ল্যাব"
      subtitle="Scene, Camera, Lights, Geometry ও Material দিয়ে ৩ডি পরমাণু মডেল — মাউস দিয়ে ঘুরিয়ে ও জুম করে দেখুন।"
      badge="ইঞ্জিন ২ · Three.js + R3F"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setOrbitSpeed(1.2);
        setLightIntensity(1.4);
        setWireframe(false);
        setIsPlaying(true);
      }}
      telemetry={[
        { label: "ঘূর্ণন গতি", value: `${toBanglaDigits(orbitSpeed.toFixed(1))}×`, highlight: true },
        { label: "আলোর তীব্রতা", value: toBanglaDigits(lightIntensity.toFixed(1)) },
        { label: "ম্যাটেরিয়াল", value: wireframe ? "Wireframe" : "Standard PBR" },
      ]}
    >
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="h-72 overflow-hidden rounded-xl border border-border bg-slate-950">
          <Canvas camera={{ position: [0, 2.2, 5.2], fov: 45 }}>
            <ambientLight intensity={0.45} />
            <pointLight position={[5, 5, 5]} intensity={lightIntensity * 22} />
            <AtomCore
              orbitSpeed={orbitSpeed}
              wireframe={wireframe}
              isPlaying={isPlaying}
            />
            <OrbitControls enablePan={false} />
          </Canvas>
        </div>

        <div className="space-y-4 rounded-xl border border-border bg-surface-muted/40 p-4">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">কক্ষপথের গতি</span>
              <span className="font-mono text-accent">
                {toBanglaDigits(orbitSpeed.toFixed(1))}×
              </span>
            </div>
            <input
              type="range"
              min={0.2}
              max={3.0}
              step={0.1}
              value={orbitSpeed}
              onChange={(e) => setOrbitSpeed(Number(e.target.value))}
              aria-label="কক্ষপথের গতি"
              className="w-full accent-accent"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">Point Light তীব্রতা</span>
              <span className="font-mono text-accent">
                {toBanglaDigits(lightIntensity.toFixed(1))}
              </span>
            </div>
            <input
              type="range"
              min={0.3}
              max={2.5}
              step={0.1}
              value={lightIntensity}
              onChange={(e) => setLightIntensity(Number(e.target.value))}
              aria-label="আলোর তীব্রতা"
              className="w-full accent-accent"
            />
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-foreground">
            <input
              type="checkbox"
              checked={wireframe}
              onChange={(e) => setWireframe(e.target.checked)}
              className="accent-accent"
            />
            <span>Wireframe জ্যামিতি দেখান</span>
          </label>
        </div>
      </div>
    </SimulationFrame>
  );
}
