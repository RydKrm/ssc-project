"use client";

import { useMemo, useRef, useState } from "react";
import * as d3 from "d3";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import katex from "katex";
import { RotateCcw, Zap } from "lucide-react";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const SHELLS = [
  { n: 1, name: "K", r: 30, energy: -13.6 },
  { n: 2, name: "L", r: 54, energy: -3.4 },
  { n: 3, name: "M", r: 78, energy: -1.51 },
  { n: 4, name: "N", r: 102, energy: -0.85 },
  { n: 5, name: "O", r: 124, energy: -0.54 },
];

const ELEMENTS = [
  { symbol: "H", name: "হাইড্রোজেন", z: 1, shells: [1] },
  { symbol: "He", name: "হিলিয়াম", z: 2, shells: [2] },
  { symbol: "Li", name: "লিথিয়াম", z: 3, shells: [2, 1] },
  { symbol: "C", name: "কার্বন", z: 6, shells: [2, 4] },
  { symbol: "Ne", name: "নিয়ন", z: 10, shells: [2, 8] },
  { symbol: "Na", name: "সোডিয়াম", z: 11, shells: [2, 8, 1] },
];

const TRANSITION_PRESETS = [
  { label: "n=৩ → n=২ (লাল Hα)", ni: 3, nf: 2 },
  { label: "n=৪ → n=২ (সবুজ-নীল Hβ)", ni: 4, nf: 2 },
  { label: "n=৫ → n=২ (বেগুনি Hγ)", ni: 5, nf: 2 },
  { label: "n=২ → n=১ (লাইম্যান UV)", ni: 2, nf: 1 },
  { label: "n=১ → n=৩ (ফোটন শোষণ)", ni: 1, nf: 3 },
];

function getSpectralInfo(ni: number, nf: number) {
  const ei = -13.6 / (ni * ni);
  const ef = -13.6 / (nf * nf);
  const deltaE = Math.abs(ei - ef);
  const wavelengthNm = deltaE > 0 ? 1239.8 / deltaE : 0;
  const isEmission = ni > nf;
  const lower = Math.min(ni, nf);

  let series = "—";
  if (ni !== nf) {
    series =
      lower === 1
        ? "লাইম্যান শ্রেণি (UV)"
        : lower === 2
          ? "বামার শ্রেণি (দৃশ্যমান)"
          : lower === 3
            ? "প্যাসচেন শ্রেণি (IR)"
            : "ব্র্যাকেট শ্রেণি (IR)";
  }

  let color = "#2563eb";
  let regionLabel = "দৃশ্যমান";
  if (wavelengthNm >= 620 && wavelengthNm <= 750) {
    color = "#ef4444";
    regionLabel = "লাল আলো";
  } else if (wavelengthNm >= 475 && wavelengthNm < 520) {
    color = "#06b6d4";
    regionLabel = "সবুজ-নীল আলো";
  } else if (wavelengthNm >= 400 && wavelengthNm < 475) {
    color = "#6366f1";
    regionLabel = "নীল-বেগুনি আলো";
  } else if (wavelengthNm > 0 && wavelengthNm < 400) {
    color = "#a855f7";
    regionLabel = "অতিবেগুনি (UV)";
  } else if (wavelengthNm > 750) {
    color = "#f97316";
    regionLabel = "অবলোহিত (IR)";
  }

  return { ei, ef, deltaE, wavelengthNm, isEmission, series, color, regionLabel };
}

export function AtomicOrbitalLab() {
  const [mode, setMode] = useState<"transition" | "elements">("transition");
  const [ni, setNi] = useState(3);
  const [nf, setNf] = useState(2);
  const [playTrigger, setPlayTrigger] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [selectedElement, setSelectedElement] = useState(ELEMENTS[0]);

  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const info = getSpectralInfo(ni, nf);
  const rStart = SHELLS.find((s) => s.n === ni)?.r ?? 78;
  const rEnd = SHELLS.find((s) => s.n === nf)?.r ?? 54;

  // GSAP Timeline for rich electron jump + shell ripple + photon emission/absorption
  useGSAP(
    () => {
      if (mode !== "transition") return;

      // Continuous subtle orbital rotation for outer ring feel
      gsap.to(".bohr-orbit-spin", {
        rotation: 360,
        transformOrigin: "0px 0px",
        duration: 12,
        repeat: -1,
        ease: "none",
      });

      if (ni === nf) return;

      const tl = gsap.timeline({
        onUpdate: () => {
          setProgress(tl.progress());
        },
        onComplete: () => {
          setIsPlaying(false);
        },
      });

      const isEmit = ni > nf;

      // Reset states
      gsap.set(".bohr-electron", { attr: { cx: rStart, cy: 0 }, scale: 1 });
      gsap.set(".bohr-trail-ring", { attr: { r: rStart }, opacity: 0 });
      gsap.set(".bohr-photon", {
        x: isEmit ? rEnd : 142,
        y: isEmit ? 0 : -28,
        opacity: 0,
        scale: 0.7,
      });
      gsap.set(".bohr-d3-arrow", { opacity: 0.25 });

      if (isEmit) {
        // 1. Electron glows on initial shell, then jumps inward
        tl.to(".bohr-electron", {
          scale: 1.35,
          transformOrigin: "center",
          duration: 0.3,
          ease: "power2.out",
        })
          .to(
            ".bohr-trail-ring",
            { opacity: 0.75, duration: 0.2 },
            "<"
          )
          .to(".bohr-electron", {
            attr: { cx: rEnd },
            scale: 1,
            duration: 0.75,
            ease: "elastic.out(1, 0.65)",
          })
          .to(
            ".bohr-trail-ring",
            { attr: { r: rEnd }, opacity: 0, duration: 0.65, ease: "power2.out" },
            "<"
          )
          .to(".bohr-d3-arrow", { opacity: 1, duration: 0.35 }, "<")
          // 2. Photon burst outward
          .fromTo(
            ".bohr-photon",
            { x: rEnd + 4, y: 0, opacity: 1, scale: 0.85 },
            {
              x: 152,
              y: -30,
              opacity: 0,
              scale: 1.2,
              duration: 1.05,
              ease: "power1.out",
            },
            "-=0.45"
          );
      } else {
        // Absorption: photon flies in -> hits electron -> electron jumps outward
        tl.fromTo(
          ".bohr-photon",
          { x: 150, y: -30, opacity: 0, scale: 1.05 },
          {
            x: rStart + 6,
            y: 0,
            opacity: 1,
            scale: 0.85,
            duration: 0.85,
            ease: "power2.in",
          }
        )
          .to(".bohr-photon", { opacity: 0, duration: 0.12 })
          .to(".bohr-electron", {
            attr: { cx: rEnd },
            scale: 1.25,
            duration: 0.75,
            ease: "back.out(1.6)",
          })
          .to(".bohr-electron", { scale: 1, duration: 0.25 })
          .to(".bohr-d3-arrow", { opacity: 1, duration: 0.35 }, "<");
      }

      tlRef.current = tl;
      setIsPlaying(true);
    },
    { scope: stageRef, dependencies: [ni, nf, playTrigger, mode, rStart, rEnd] }
  );

  // D3 non-uniform Energy Level scale (-14.2 eV to 0 eV)
  const d3Energy = useMemo(() => {
    const yScale = d3.scaleLinear().domain([-14.5, 0.6]).range([228, 22]);
    const levels = SHELLS.map((s) => ({
      ...s,
      py: yScale(s.energy),
    }));
    const yNi = yScale(info.ei);
    const yNf = yScale(info.ef);

    // Visible spectrum bar (380nm to 750nm)
    const specScale = d3.scaleLinear().domain([380, 750]).range([18, 262]);
    const markerX =
      info.wavelengthNm >= 380 && info.wavelengthNm <= 750
        ? specScale(info.wavelengthNm)
        : null;

    return { levels, yNi, yNf, markerX };
  }, [info.ei, info.ef, info.wavelengthNm]);

  // KaTeX live equation
  const formulaHtml = useMemo(() => {
    if (ni === nf) {
      return katex.renderToString(
        `E_{${ni}} = -\\frac{13.6}{${ni}^2} = ${info.ei.toFixed(2)}\\text{ eV}`,
        { displayMode: false, throwOnError: false }
      );
    }
    return katex.renderToString(
      `\\Delta E = |${info.ei.toFixed(2)} - (${info.ef.toFixed(2)})| = ${info.deltaE.toFixed(2)}\\text{ eV} \\;\\Rightarrow\\; \\lambda = ${Math.round(info.wavelengthNm)}\\text{ nm}`,
      { displayMode: false, throwOnError: false }
    );
  }, [ni, nf, info]);

  function triggerTransition(from: number, to: number) {
    setNi(from);
    setNf(to);
    setPlayTrigger((c) => c + 1);
  }

  function handleTogglePlay() {
    const tl = tlRef.current;
    if (!tl) return;
    if (tl.progress() >= 0.99) {
      tl.restart();
      setIsPlaying(true);
      return;
    }
    if (tl.paused()) {
      tl.resume();
      setIsPlaying(true);
    } else {
      tl.pause();
      setIsPlaying(false);
    }
  }

  return (
    <SimulationFrame
      title="GSAP + D3 কোয়ান্টাম শক্তিস্তর ও বর্ণালি ল্যাব"
      subtitle="D3-স্কেলে অসমান শক্তিস্তর, GSAP টাইমলাইনে ফোটন নিঃসরণ/শোষণ এবং ৪০০–৭৫০ nm দৃশ্যমান বর্ণালি রেখা দেখুন।"
      badge="SSC ও HSC রসায়ন · পরমাণুর গঠন"
      isPlaying={mode === "transition" ? isPlaying : undefined}
      onTogglePlay={mode === "transition" ? handleTogglePlay : undefined}
      onReset={
        mode === "transition"
          ? () => {
              tlRef.current?.restart();
              setIsPlaying(true);
            }
          : undefined
      }
      telemetry={
        mode === "transition"
          ? [
              { label: "শক্তিস্তর লাফ", value: `n=${toBanglaDigits(ni)} → n=${toBanglaDigits(nf)}`, highlight: true },
              { label: "শক্তির পার্থক্য (ΔE)", value: `${toBanglaDigits(info.deltaE.toFixed(2))} eV` },
              { label: "তরঙ্গদৈর্ঘ্য (λ)", value: info.wavelengthNm > 0 ? `${toBanglaDigits(Math.round(info.wavelengthNm))} nm` : "—", highlight: true },
              { label: "বর্ণালি ও অঞ্চল", value: `${info.series} · ${info.regionLabel}` },
            ]
          : [
              { label: "মৌল", value: `${selectedElement.name} (${selectedElement.symbol})`, highlight: true },
              { label: "পারমাণবিক সংখ্যা (Z)", value: toBanglaDigits(selectedElement.z) },
              { label: "ইলেকট্রন বিন্যাস", value: selectedElement.shells.map((c) => toBanglaDigits(c)).join(", "), highlight: true },
              { label: "শক্তিস্তর সংখ্যা", value: toBanglaDigits(selectedElement.shells.length) },
            ]
      }
    >
      {/* Mode Switch */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-border bg-surface-muted/60 p-1 text-xs">
          <button
            type="button"
            onClick={() => setMode("transition")}
            className={cn(
              "rounded-lg px-3 py-1.5 font-medium transition-colors",
              mode === "transition"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            ১. GSAP লাফ ও D3 শক্তিস্তর (H)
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
            ২. মৌলের ইলেকট্রন বিন্যাস (২n²)
          </button>
        </div>

        {mode === "transition" ? (
          <div
            className="overflow-x-auto rounded-lg border border-border bg-surface-muted/50 px-3 py-1.5 text-xs"
            dangerouslySetInnerHTML={{ __html: formulaHtml }}
          />
        ) : null}
      </div>

      <div ref={stageRef}>
        {mode === "transition" ? (
          <div className="space-y-4">
            {/* Visuals Row: Bohr Atom (GSAP) + D3 Energy Levels & Spectrum */}
            <div className="grid gap-4 lg:grid-cols-2">
              {/* Left: GSAP Bohr Atom */}
              <div className="overflow-hidden rounded-xl border border-border bg-surface-muted/40">
                <svg
                  viewBox="0 0 320 265"
                  className="h-auto w-full"
                  role="img"
                  aria-label="GSAP চালিত বোর পরমাণু ও ফোটন নিঃসরণ অ্যানিমেশন"
                >
                  <defs>
                    <radialGradient id="nucleusGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <g transform="translate(154, 132)">
                    {/* Nucleus halo */}
                    <circle r={24} fill="url(#nucleusGlow)" />

                    {SHELLS.map((shell) => {
                      const isActive = shell.n === nf || shell.n === ni;
                      return (
                        <g key={shell.n}>
                          <circle
                            r={shell.r}
                            fill="none"
                            stroke={shell.n === nf ? info.color : "currentColor"}
                            strokeOpacity={isActive ? 0.55 : 0.18}
                            strokeWidth={shell.n === nf ? 1.8 : 1}
                            strokeDasharray={shell.n === nf ? undefined : "3 3"}
                          />
                          <text
                            x={4}
                            y={-shell.r + 10}
                            fontSize={8.5}
                            fill="currentColor"
                            opacity={0.55}
                          >
                            {shell.name}
                          </text>
                        </g>
                      );
                    })}

                    {/* Nucleus */}
                    <circle r={11} fill="#ef4444" />
                    <text textAnchor="middle" y={3.5} fontSize={9.5} fill="#ffffff" fontWeight={700}>
                      p⁺
                    </text>

                    {/* Expanding / Contracting trail ring */}
                    <circle
                      className="bohr-trail-ring"
                      r={rStart}
                      fill="none"
                      stroke={info.color}
                      strokeWidth={2}
                      opacity={0}
                    />

                    {/* Orbiting Electron */}
                    <g className="bohr-orbit-spin">
                      <circle
                        className="bohr-electron"
                        cx={rStart}
                        cy={0}
                        r={6.5}
                        fill="#2563eb"
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                    </g>

                    {/* Animated Photon Packet */}
                    <g className="bohr-photon" opacity={0}>
                      <circle r={10} fill={info.color} fillOpacity={0.22} />
                      <path
                        d="M -14 0 Q -8 -8 -2 0 T 10 0 T 22 0"
                        fill="none"
                        stroke={info.color}
                        strokeWidth={2.8}
                        strokeLinecap="round"
                      />
                      <text x={-10} y={-13} fontSize={9.5} fill={info.color} fontWeight={700}>
                        {info.isEmission ? "hν নিঃসরণ" : "hν শোষণ"}
                      </text>
                    </g>
                  </g>
                </svg>
              </div>

              {/* Right: D3 Energy Level Diagram + Visible Spectrum */}
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-surface-muted/40 p-3">
                <svg
                  viewBox="0 0 280 245"
                  className="h-auto w-full"
                  role="img"
                  aria-label="D3 স্কেলে হাইড্রোজেনের শক্তিস্তর ডায়াগ্রাম"
                >
                  <text x="12" y="16" fontSize={10} fill="currentColor" opacity={0.7} fontWeight={600}>
                    শক্তিস্তর (eV) — উপরের স্তরগুলো কাছাকাছি!
                  </text>

                  {/* Energy Levels */}
                  {d3Energy.levels.map((lvl) => (
                    <g key={lvl.n}>
                      <line
                        x1={48}
                        y1={lvl.py}
                        x2={215}
                        y2={lvl.py}
                        stroke={lvl.n === nf || lvl.n === ni ? info.color : "currentColor"}
                        strokeOpacity={lvl.n === nf || lvl.n === ni ? 0.9 : 0.28}
                        strokeWidth={lvl.n === nf || lvl.n === ni ? 2.2 : 1.25}
                      />
                      <text x={12} y={lvl.py + 3} fontSize={9.5} fill="currentColor" opacity={0.75}>
                        n={toBanglaDigits(lvl.n)}
                      </text>
                      <text x={222} y={lvl.py + 3} fontSize={9} fill="currentColor" opacity={0.65}>
                        {lvl.energy} eV
                      </text>
                    </g>
                  ))}

                  {/* Transition Arrow */}
                  {ni !== nf ? (
                    <g className="bohr-d3-arrow">
                      <line
                        x1={132}
                        y1={d3Energy.yNi}
                        x2={132}
                        y2={d3Energy.yNf}
                        stroke={info.color}
                        strokeWidth={2.75}
                      />
                      <polygon
                        points={
                          d3Energy.yNf > d3Energy.yNi
                            ? `132,${d3Energy.yNf + 2} 127,${d3Energy.yNf - 7} 137,${d3Energy.yNf - 7}`
                            : `132,${d3Energy.yNf - 2} 127,${d3Energy.yNf + 7} 137,${d3Energy.yNf + 7}`
                        }
                        fill={info.color}
                      />
                      <rect
                        x={140}
                        y={(d3Energy.yNi + d3Energy.yNf) / 2 - 9}
                        width={68}
                        height={18}
                        rx={5}
                        fill={info.color}
                        fillOpacity={0.14}
                      />
                      <text
                        x={174}
                        y={(d3Energy.yNi + d3Energy.yNf) / 2 + 3.5}
                        textAnchor="middle"
                        fontSize={9}
                        fill={info.color}
                        fontWeight={700}
                      >
                        ΔE={info.deltaE.toFixed(2)} eV
                      </text>
                    </g>
                  ) : null}
                </svg>

                {/* Visible Spectrum Bar (380 - 750 nm) */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10.5px] text-subtle">
                    <span>দৃশ্যমান বর্ণালি (৩৮০–৭৫০ nm)</span>
                    <span className="font-medium text-foreground">
                      {info.wavelengthNm > 0
                        ? `${toBanglaDigits(Math.round(info.wavelengthNm))} nm (${info.regionLabel})`
                        : "—"}
                    </span>
                  </div>
                  <svg viewBox="0 0 280 28" className="h-7 w-full rounded-md border border-border">
                    <defs>
                      <linearGradient id="visSpectrum" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#7c3aed" />
                        <stop offset="22%" stopColor="#2563eb" />
                        <stop offset="42%" stopColor="#06b6d4" />
                        <stop offset="58%" stopColor="#22c55e" />
                        <stop offset="76%" stopColor="#eab308" />
                        <stop offset="100%" stopColor="#ef4444" />
                      </linearGradient>
                    </defs>
                    <rect x="0" y="0" width="280" height="28" fill="url(#visSpectrum)" opacity={0.28} />
                    {d3Energy.markerX !== null ? (
                      <line
                        x1={d3Energy.markerX}
                        y1={0}
                        x2={d3Energy.markerX}
                        y2={28}
                        stroke={info.color}
                        strokeWidth={3.5}
                      />
                    ) : (
                      <text x="140" y="17" textAnchor="middle" fontSize={9.5} fill="currentColor" opacity={0.8}>
                        {info.wavelengthNm < 380
                          ? "অতিবেগুনি (UV) — দৃশ্যমান সীমার বাইরে"
                          : "অবলোহিত (IR) — দৃশ্যমান সীমার বাইরে"}
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </div>

            {/* GSAP Timeline Scrubber + Controls */}
            <div className="space-y-3 rounded-xl border border-border bg-surface-muted/40 p-4">
              <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <div>
                  <label className="mb-1 block text-xs font-medium text-foreground">
                    আদি স্তর (nᵢ)
                  </label>
                  <select
                    value={ni}
                    onChange={(e) => setNi(Number(e.target.value))}
                    className="w-full rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs text-foreground"
                  >
                    {SHELLS.map((s) => (
                      <option key={s.n} value={s.n}>
                        {s.name} (n = {toBanglaDigits(s.n)})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-foreground">
                    শেষ স্তর (n_f)
                  </label>
                  <select
                    value={nf}
                    onChange={(e) => setNf(Number(e.target.value))}
                    className="w-full rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs text-foreground"
                  >
                    {SHELLS.map((s) => (
                      <option key={s.n} value={s.n}>
                        {s.name} (n = {toBanglaDigits(s.n)})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={ni === nf}
                    onClick={() => triggerTransition(ni, nf)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-40"
                  >
                    <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>লাফ দেখান</span>
                  </button>
                  <button
                    type="button"
                    disabled={ni === nf}
                    onClick={() => {
                      const tl = tlRef.current;
                      if (!tl) return;
                      tl.reverse();
                      setIsPlaying(true);
                    }}
                    title="উল্টো দিকে অ্যানিমেশন (Reverse)"
                    className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground hover:border-border-strong disabled:opacity-40"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>রিভার্স</span>
                  </button>
                </div>
              </div>

              {/* GSAP Progress Scrubber */}
              <div>
                <div className="mb-1 flex justify-between text-[11px] text-subtle">
                  <span>GSAP অ্যানিমেশন অগ্রগতি (টেনে ফ্রেম-বাই-ফ্রেম দেখুন)</span>
                  <span className="font-mono text-accent">
                    {toBanglaDigits(Math.round(progress * 100))}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={progress}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    tlRef.current?.pause();
                    tlRef.current?.progress(val);
                    setProgress(val);
                    setIsPlaying(false);
                  }}
                  aria-label="অ্যানিমেশন অগ্রগতি"
                  className="w-full accent-accent"
                />
              </div>

              {/* Presets */}
              <div className="flex flex-wrap gap-1.5">
                {TRANSITION_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => triggerTransition(preset.ni, preset.nf)}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-[11px] transition-colors",
                      ni === preset.ni && nf === preset.nf
                        ? "border-accent bg-accent/10 font-medium text-accent"
                        : "border-border bg-surface text-muted hover:text-foreground"
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Mode 2: Multi-shell element configuration */
          <div className="grid gap-5 md:grid-cols-[1.05fr_1fr] md:items-center">
            <div className="overflow-hidden rounded-xl border border-border bg-surface-muted/40">
              <svg
                viewBox="0 0 320 265"
                className="h-auto w-full"
                role="img"
                aria-label="২n² নীতি অনুযায়ী মৌলের ইলেকট্রন বিন্যাস"
              >
                <g transform="translate(160, 132)">
                  {SHELLS.slice(0, 4).map((shell) => (
                    <circle
                      key={shell.n}
                      r={shell.r}
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity={0.22}
                      strokeDasharray="3 3"
                    />
                  ))}
                  <circle r={13} fill="#ef4444" />
                  <text textAnchor="middle" y={4} fontSize={10} fill="#ffffff" fontWeight={700}>
                    {selectedElement.z}+
                  </text>
                  {selectedElement.shells.map((count, sIdx) => {
                    const r = SHELLS[sIdx]?.r ?? 102;
                    return (
                      <g key={`${selectedElement.symbol}-${sIdx}`}>
                        {Array.from({ length: count }).map((_, eIdx) => {
                          const theta = (eIdx / count) * Math.PI * 2;
                          return (
                            <circle
                              key={eIdx}
                              cx={r * Math.cos(theta)}
                              cy={r * Math.sin(theta)}
                              r={5}
                              fill="#2563eb"
                              stroke="#ffffff"
                              strokeWidth={1.5}
                            />
                          );
                        })}
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>

            <div className="space-y-4 rounded-xl border border-border bg-surface-muted/40 p-4">
              <p className="text-xs leading-relaxed text-muted">
                বোর মডেল ও ২n² নীতি অনুযায়ী প্রতিটি শক্তিস্তরে সর্বোচ্চ ইলেকট্রন
                ধারণক্ষমতা দেখতে মৌল নির্বাচন করুন:
              </p>
              <div className="flex flex-wrap gap-2">
                {ELEMENTS.map((el) => (
                  <button
                    key={el.symbol}
                    type="button"
                    onClick={() => setSelectedElement(el)}
                    className={cn(
                      "rounded-xl border px-3 py-2 text-xs transition-colors",
                      selectedElement.symbol === el.symbol
                        ? "border-accent bg-accent/10 font-semibold text-accent"
                        : "border-border bg-surface text-foreground hover:border-border-strong"
                    )}
                  >
                    <span className="font-mono font-bold">{el.symbol}</span> · {el.name}
                  </button>
                ))}
              </div>
              <div className="rounded-lg border border-border bg-surface p-3 text-xs text-muted">
                প্রতিটি কক্ষপথের সর্বোচ্চ ক্ষমতা: K = ২, L = ৮, M = ১৮, N = ৩২।
              </div>
            </div>
          </div>
        )}
      </div>
    </SimulationFrame>
  );
}
