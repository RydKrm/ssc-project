"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LabTab = "fission" | "emc2";

export function NuclearFissionMassEnergyLab({
  mode,
}: {
  mode?: LabTab;
} = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeTab, setActiveTab] = useState<LabTab>(mode ?? "fission");
  const tab = mode ?? activeTab;
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [massGrams, setMassGrams] = useState(1);

  useGSAP(
    () => {
      if (tab !== "fission") return;
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.4,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 5.2,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [tab], revertOnUpdate: true }
  );

  const fissionState = useMemo(() => {
    // 0.00 - 0.30: neutron approaches U-235
    // 0.30 - 0.50: unstable U-236 wobbles
    // 0.50 - 1.00: splits into Ba-141, Kr-92, 3 neutrons + energy burst
    if (prog < 0.3) {
      const t = prog / 0.3;
      return {
        phase: "approach" as const,
        phaseText: "ধাপ ১: ধীরগতির নিউট্রন U-235 নিউক্লিয়াসের দিকে এগোচ্ছে",
        neutronX: 64 + t * 156,
        wobble: 0,
        splitT: 0,
        massLossDisplay: "০.০০০ u",
        energyDisplay: "০ MeV",
      };
    }
    if (prog < 0.5) {
      const t = (prog - 0.3) / 0.2;
      const wobble = Math.sin(t * Math.PI * 8) * 3.5;
      return {
        phase: "unstable" as const,
        phaseText: "ধাপ ২: নিউট্রন শোষিত হয়ে অস্থিতিশীল U-236 তৈরি হয়েছে!",
        neutronX: 220,
        wobble,
        splitT: 0,
        massLossDisplay: "০.০০০ u",
        energyDisplay: "০ MeV",
      };
    }
    const splitT = Math.min(1, (prog - 0.5) / 0.45);
    const eased = 1 - Math.pow(1 - splitT, 2);
    const loss = (0.215 * eased).toFixed(3);
    const mev = Math.round(200 * eased);
    return {
      phase: "split" as const,
      phaseText:
        "ধাপ ৩: ফিশন! Ba-141, Kr-92 ও ৩টি নিউট্রনের সাথে Δm ভর থেকে বিশাল শক্তি মুক্ত হচ্ছে",
      neutronX: 220,
      wobble: 0,
      splitT: eased,
      massLossDisplay: `${toBanglaDigits(loss)} u`,
      energyDisplay: `${toBanglaDigits(mev)} MeV`,
    };
  }, [prog]);

  const emc2Calc = useMemo(() => {
    // E = m * c^2; m in kg = massGrams / 1000
    // c = 3e8 m/s => c^2 = 9e16 m^2/s^2
    // E (J) = massGrams * 9e13 J = massGrams * 90 TJ
    const energyTJ = massGrams * 90; // Terajoules (10^12 J)
    const coalTons = Math.round(massGrams * 3000); // ~3000 tons of coal per gram
    return { energyTJ, coalTons };
  }, [massGrams]);

  function togglePlay() {
    const tl = tlRef.current;
    if (!tl) return;
    if (tl.paused()) {
      tl.resume();
      setIsPlaying(true);
    } else {
      tl.pause();
      setIsPlaying(false);
    }
  }

  function replay() {
    const tl = tlRef.current;
    if (!tl) return;
    setProg(0);
    tl.restart();
    setIsPlaying(true);
  }

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            {tab === "emc2"
              ? "ইন্টারেক্টিভ ল্যাব · ভর ও শক্তির সমতা"
              : "GSAP অ্যানিমেশন · নিউক্লিয়ার ফিশন"}
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {tab === "emc2"
              ? "আইনস্টাইনের E = mc² ভর-শক্তি ক্যালকুলেটর"
              : "ইউরেনিয়াম-২৩৫ ফিশন ও ভর ত্রুটি (Δm) অ্যানিমেশন"}
          </h4>
        </div>

        {tab === "fission" ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "থামান" : "চালান"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={replay}
              aria-label="আবার দেখান"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      {/* Tabs (shown only when mode prop is not fixed) */}
      {!mode ? (
        <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
          <button
            type="button"
            onClick={() => setActiveTab("fission")}
            className={cn(
              "rounded-lg border px-3 py-1 text-xs transition-colors",
              tab === "fission"
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            ১. ইউরেনিয়াম-২৩৫ ফিশন প্রক্রিয়া
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("emc2")}
            className={cn(
              "rounded-lg border px-3 py-1 text-xs transition-colors",
              tab === "emc2"
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            ২. E = mc² ভর-শক্তি ক্যালকুলেটর
          </button>
        </div>
      ) : null}

      {tab === "fission" ? (
        <div className="space-y-3 p-4">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs font-medium text-foreground">
            {fissionState.phaseText}
          </div>

          <svg
            viewBox="0 0 560 190"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="ইউরেনিয়াম-২৩৫ নিউক্লিয়ার ফিশন অ্যানিমেশন"
          >
            {/* Incoming neutron (phase 1) */}
            {fissionState.phase === "approach" ? (
              <g>
                <line
                  x1={38}
                  y1={95}
                  x2={fissionState.neutronX - 10}
                  y2={95}
                  stroke="#0284c7"
                  strokeWidth={2}
                  strokeDasharray="4 3"
                />
                <circle
                  cx={fissionState.neutronX}
                  cy={95}
                  r={8}
                  fill="#0284c7"
                />
                <text
                  x={fissionState.neutronX}
                  y={78}
                  textAnchor="middle"
                  fontSize={9.5}
                  fontWeight="bold"
                  fill="#0284c7"
                >
                  নিউট্রন (n)
                </text>
              </g>
            ) : null}

            {/* U-235 / U-236 nucleus before split */}
            {fissionState.phase !== "split" ? (
              <g
                transform={`translate(${fissionState.wobble}, ${
                  fissionState.wobble * 0.5
                })`}
              >
                <circle
                  cx={255}
                  cy={95}
                  r={fissionState.phase === "unstable" ? 37 : 33}
                  fill={fissionState.phase === "unstable" ? "#f97316" : "#7c3aed"}
                  fillOpacity={0.2}
                  stroke={
                    fissionState.phase === "unstable" ? "#f97316" : "#7c3aed"
                  }
                  strokeWidth={2.2}
                />
                <text
                  x={255}
                  y={92}
                  textAnchor="middle"
                  fontSize={12}
                  fontWeight="bold"
                  fill={
                    fissionState.phase === "unstable" ? "#ea580c" : "#7c3aed"
                  }
                >
                  {fissionState.phase === "unstable" ? "U-236*" : "U-235"}
                </text>
                <text
                  x={255}
                  y={108}
                  textAnchor="middle"
                  fontSize={8.5}
                  fill="currentColor"
                  opacity={0.75}
                >
                  {fissionState.phase === "unstable"
                    ? "অস্থিতিশীল"
                    : "৯২ প্রোটন + ১৪৩ নিউট্রন"}
                </text>
              </g>
            ) : (
              <g>
                {/* Energy shockwave */}
                <circle
                  cx={255}
                  cy={95}
                  r={22 + fissionState.splitT * 58}
                  fill="#eab308"
                  fillOpacity={Math.max(0, 0.32 * (1 - fissionState.splitT))}
                  stroke="#eab308"
                  strokeOpacity={Math.max(0, 0.8 * (1 - fissionState.splitT))}
                  strokeWidth={2}
                />

                {/* Ba-141 */}
                <g
                  transform={`translate(${255 + fissionState.splitT * 135}, ${
                    95 - fissionState.splitT * 46
                  })`}
                >
                  <circle
                    r={25}
                    fill="#10b981"
                    fillOpacity={0.18}
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                  <text
                    y={4}
                    textAnchor="middle"
                    fontSize={10.5}
                    fontWeight="bold"
                    fill="#10b981"
                  >
                    Ba-141
                  </text>
                </g>

                {/* Kr-92 */}
                <g
                  transform={`translate(${255 + fissionState.splitT * 135}, ${
                    95 + fissionState.splitT * 46
                  })`}
                >
                  <circle
                    r={21}
                    fill="#2563eb"
                    fillOpacity={0.18}
                    stroke="#2563eb"
                    strokeWidth={2}
                  />
                  <text
                    y={4}
                    textAnchor="middle"
                    fontSize={10.5}
                    fontWeight="bold"
                    fill="#2563eb"
                  >
                    Kr-92
                  </text>
                </g>

                {/* 3 emitted neutrons */}
                {[-28, 0, 28].map((dy, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${
                      275 + fissionState.splitT * 215
                    }, ${95 + fissionState.splitT * dy * 1.4})`}
                  >
                    <circle r={6.5} fill="#0284c7" />
                    <text
                      x={12}
                      y={3}
                      fontSize={8.5}
                      fontWeight="bold"
                      fill="#0284c7"
                    >
                      n
                    </text>
                  </g>
                ))}

                {/* Energy burst label */}
                <text
                  x={255}
                  y={98}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight="bold"
                  fill="#d97706"
                >
                  + তাপ ও গতিশক্তি (Δm c²)
                </text>
              </g>
            )}
          </svg>

          {/* Metrics row */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
              <span className="text-muted">হারানো ভর (ভর ত্রুটি Δm): </span>
              <strong className="font-mono text-rose-600 dark:text-rose-400">
                {fissionState.massLossDisplay}
              </strong>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
              <span className="text-muted">উৎপন্ন শক্তি (E = Δm c²): </span>
              <strong className="font-mono text-emerald-600 dark:text-emerald-400">
                {fissionState.energyDisplay}
              </strong>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 p-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="mass-grams-slider" className="font-semibold text-foreground">
                রূপান্তরিত ভরের পরিমাণ (m):
              </label>
              <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono font-bold text-accent">
                {toBanglaDigits(massGrams)} গ্রাম ({toBanglaDigits((massGrams / 1000).toFixed(3))} কেজি)
              </span>
            </div>
            <input
              id="mass-grams-slider"
              type="range"
              min={1}
              max={20}
              step={1}
              value={massGrams}
              onChange={(e) => setMassGrams(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface-muted/40 p-3">
              <div className="text-[11px] text-muted">উৎপন্ন মোট শক্তি (E = mc²)</div>
              <div className="mt-1 font-mono text-lg font-bold text-accent">
                {toBanglaDigits(emc2Calc.energyTJ)} × ১০¹² জুল
              </div>
              <div className="mt-0.5 text-[11px] text-muted">
                ({toBanglaDigits(emc2Calc.energyTJ)} টেরাজুল)
              </div>
            </div>
            <div className="rounded-xl border border-border bg-surface-muted/40 p-3">
              <div className="text-[11px] text-muted">বাস্তব তুলনা</div>
              <div className="mt-1 text-base font-bold text-emerald-600 dark:text-emerald-400">
                প্রায় {toBanglaDigits(emc2Calc.coalTons)} টন কয়লার সমান!
              </div>
              <div className="mt-0.5 text-[11px] text-muted">
                মাত্র সামান্য ভরেই বিপুল শক্তি লুকানো থাকে
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
