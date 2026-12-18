"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export type RiyadSceneMode =
  | "uniform"
  | "positive"
  | "deceleration"
  | "centripetal";

interface RiyadBikeAnimationProps {
  mode: RiyadSceneMode;
}

const META: Record<
  RiyadSceneMode,
  { badge: string; title: string; subtitle: string }
> = {
  uniform: {
    badge: "গল্প ২ · সমবেগ (a = ০)",
    title: "ফাঁকা রাস্তায় ৪০ m/s স্থির গতিতে রিয়াদের বাইক",
    subtitle: "বেগ ৪০ m/s-এ স্থির থাকলে প্রতি সেকেন্ডে সমান (৪০ মিটার) দূরত্ব অতিক্রম করে।",
  },
  positive: {
    badge: "গল্প ১ · ধনাত্মক ত্বরণ (a > ০)",
    title: "স্থির অবস্থা থেকে গতি বাড়ানো (১০m → ১৫m → ২৫m)",
    subtitle: "শূন্য থেকে শুরু করে প্রতি সেকেন্ডে বাইকের গতি ও অতিক্রান্ত দূরত্ব বাড়ছে।",
  },
  deceleration: {
    badge: "গল্প ৩ · মন্দন / গতি কমানো (a < ০)",
    title: "ট্রাফিক লাইট দেখে ব্রেক কষে থামা (৪০ → ২০ → ০ m/s)",
    subtitle: "বাইক সামনে এগোলেও (v⃗ ডানে), ব্রেকের ত্বরণ বিপরীত দিকে (a⃗ বামে)।",
  },
  centripetal: {
    badge: "গল্প ৪ · কেন্দ্রমুখী ত্বরণ (a_c = v²/r)",
    title: "গোলচত্বরে সমান দ্রুতিতে বাঁক নেওয়া",
    subtitle: "স্পিডোমিটার ১০ m/s স্থির থাকলেও দিক বদলানোয় কেন্দ্রমুখী ত্বরণ তৈরি হয়।",
  },
};

function MotorbikeSvg({
  braking = false,
  boosting = false,
}: {
  braking?: boolean;
  boosting?: boolean;
}) {
  return (
    <g>
      {/* Exhaust / Boost flame */}
      {boosting ? (
        <polygon
          className="bike-boost"
          points="-24,2 -36,-2 -32,2 -36,6"
          fill="#10b981"
          opacity={0.9}
        />
      ) : null}

      {/* Rear Brake Light */}
      {braking ? (
        <circle cx={-23} cy={-2} r={4} fill="#ef4444" opacity={0.95} />
      ) : null}

      {/* Wheels */}
      <g transform="translate(-14, 10)" className="bike-wheel">
        <circle r={7} fill="none" stroke="currentColor" strokeWidth={2.5} />
        <line x1={-5} y1={0} x2={5} y2={0} stroke="currentColor" strokeWidth={1.2} />
        <line x1={0} y1={-5} x2={0} y2={5} stroke="currentColor" strokeWidth={1.2} />
      </g>
      <g transform="translate(15, 10)" className="bike-wheel">
        <circle r={7} fill="none" stroke="currentColor" strokeWidth={2.5} />
        <line x1={-5} y1={0} x2={5} y2={0} stroke="currentColor" strokeWidth={1.2} />
        <line x1={0} y1={-5} x2={0} y2={5} stroke="currentColor" strokeWidth={1.2} />
      </g>

      {/* Bike Frame & Body */}
      <path
        d="M -18 5 L -6 -4 L 8 -4 L 16 6 L 10 8 L -14 8 Z"
        fill="#2563eb"
      />
      {/* Handlebar & Headlight */}
      <line x1={6} y1={-4} x2={12} y2={-11} stroke="currentColor" strokeWidth={2} />
      <circle cx={15} cy={-6} r={2.5} fill="#fbbf24" />

      {/* Rider Riyad */}
      <circle cx={-1} cy={-16} r={4.8} fill="#f59e0b" />
      <path
        d="M -4 -11 L 4 -11 L 7 -4 L -4 -3 Z"
        fill="#1e293b"
      />
    </g>
  );
}

export function RiyadBikeAnimation({ mode }: RiyadBikeAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedLabel, setSpeedLabel] = useState(
    mode === "positive" ? "০ m/s" : mode === "deceleration" ? "৪০ m/s" : "৪০ m/s"
  );

  const meta = META[mode];

  useGSAP(
    () => {
      if (mode === "centripetal") {
        const tl = gsap.timeline({ repeat: -1 });
        tl.to(".roundabout-rider", {
          rotation: 360,
          transformOrigin: "0px 0px",
          duration: 4.2,
          ease: "none",
        });
        gsap.to(".centripetal-arrow", {
          scale: 1.15,
          duration: 0.65,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        tlRef.current = tl;
        return;
      }

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.75 });
      const dur = 3.0;

      if (mode === "uniform") {
        setSpeedLabel("৪০ m/s");
        gsap.set(".riyad-bike", { x: 52, y: 120 });
        gsap.set(".bike-marker", { scale: 0, opacity: 0, transformOrigin: "center" });

        tl.to(".riyad-bike", { x: 540, duration: dur, ease: "none" })
          .to(
            ".bike-wheel",
            {
              rotation: 900,
              transformOrigin: "center",
              duration: dur,
              ease: "none",
            },
            "<"
          );

        [52, 174, 296, 418, 540].forEach((_, idx) => {
          tl.fromTo(
            `.bike-marker-${idx}`,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(2)" },
            (idx / 4) * dur
          );
        });
      } else if (mode === "positive") {
        const proxy = { v: 0 };
        gsap.set(".riyad-bike", { x: 64, y: 120 });
        gsap.set(".v-arrow", { scaleX: 0.08, transformOrigin: "0px 0px" });
        gsap.set(".signal-red", { opacity: 1 });
        gsap.set(".signal-green", { opacity: 0.2 });
        gsap.set(".bike-marker", { scale: 0, opacity: 0, transformOrigin: "center" });

        // Pause briefly at rest, then accelerate!
        tl.call(() => setSpeedLabel("০ m/s (স্থির)"))
          .to({}, { duration: 0.65 })
          .to(".signal-red", { opacity: 0.2, duration: 0.15 })
          .to(".signal-green", { opacity: 1, duration: 0.15 }, "<")
          .to(
            ".riyad-bike",
            { x: 548, duration: dur, ease: "power2.in" },
            ">"
          )
          .to(
            proxy,
            {
              v: 40,
              duration: dur,
              ease: "none",
              onUpdate: () => {
                setSpeedLabel(`${toBanglaDigits(Math.round(proxy.v))} m/s`);
              },
            },
            "<"
          )
          .to(
            ".v-arrow",
            { scaleX: 1.45, duration: dur, ease: "none" },
            "<"
          )
          .to(
            ".bike-wheel",
            {
              rotation: 1080,
              transformOrigin: "center",
              duration: dur,
              ease: "power2.in",
            },
            "<"
          );

        // Strobe markers at t = 0, 1, 2, 3s
        const startOffset = 0.95;
        [0, 1, 2, 3].forEach((sec) => {
          tl.fromTo(
            `.bike-marker-${sec}`,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.22, ease: "back.out(2)" },
            startOffset + (sec / 3) * dur
          );
        });
      } else if (mode === "deceleration") {
        const proxy = { v: 40 };
        gsap.set(".riyad-bike", { x: 56, y: 120 });
        gsap.set(".v-arrow", { scaleX: 1.45, transformOrigin: "0px 0px" });
        gsap.set(".bike-marker", { scale: 0, opacity: 0, transformOrigin: "center" });

        tl.call(() => setSpeedLabel("৪০ m/s"))
          .to(".riyad-bike", {
            x: 472,
            duration: dur,
            ease: "power2.out",
          })
          .to(
            proxy,
            {
              v: 0,
              duration: dur,
              ease: "none",
              onUpdate: () => {
                setSpeedLabel(`${toBanglaDigits(Math.round(proxy.v))} m/s`);
              },
            },
            "<"
          )
          .to(
            ".v-arrow",
            { scaleX: 0.08, duration: dur, ease: "none" },
            "<"
          )
          .to(
            ".bike-wheel",
            {
              rotation: 780,
              transformOrigin: "center",
              duration: dur,
              ease: "power2.out",
            },
            "<"
          );

        [0, 1, 2, 3].forEach((sec) => {
          tl.fromTo(
            `.bike-marker-${sec}`,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.22, ease: "back.out(2)" },
            (sec / 3) * dur
          );
        });
      }

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [mode] }
  );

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
            {meta.badge}
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {meta.title}
          </h4>
          <p className="text-xs text-muted">{meta.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            বেগ: {speedLabel}
          </span>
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
      </div>

      {/* Canvas */}
      <div className="p-3 sm:p-4">
        {mode === "centripetal" ? (
          <svg
            viewBox="0 0 600 220"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="গোলচত্বরে রিয়াদের বাইকের কেন্দ্রমুখী ত্বরণ"
          >
            <g transform="translate(300, 110)">
              {/* Roundabout road */}
              <circle
                r={76}
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.14}
                strokeWidth={28}
              />
              <circle
                r={76}
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.35}
                strokeDasharray="6 5"
                strokeWidth={1.5}
              />
              {/* Roundabout center island */}
              <circle r={24} fill="#10b981" fillOpacity={0.22} stroke="#10b981" strokeWidth={1.5} />
              <text textAnchor="middle" y={4} fontSize={10} fill="#10b981" fontWeight={700}>
                কেন্দ্র
              </text>

              {/* Rotating Rider */}
              <g className="roundabout-rider">
                <g transform="translate(76, 0)">
                  {/* Tangential velocity vector */}
                  <line x1={0} y1={0} x2={0} y2={-48} stroke="#2563eb" strokeWidth={2.5} />
                  <polygon points="0,-54 -4,-45 4,-45" fill="#2563eb" />
                  <text x={8} y={-36} fontSize={10.5} fill="#2563eb" fontWeight={700}>
                    v⃗ = ১০ m/s
                  </text>

                  {/* Centripetal acceleration vector */}
                  <g className="centripetal-arrow">
                    <line x1={0} y1={0} x2={-40} y2={0} stroke="#f59e0b" strokeWidth={2.5} />
                    <polygon points="-46,0 -37,-4 -37,4" fill="#f59e0b" />
                    <text x={-38} y={15} fontSize={10.5} fill="#f59e0b" fontWeight={700}>
                      a_c
                    </text>
                  </g>

                  <circle r={8} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
                </g>
              </g>
            </g>
            <text x="18" y="24" fontSize="11" fill="currentColor" opacity={0.75}>
              গোলচত্বরে দ্রুতি সমান, কিন্তু দিক বদলানোয় কেন্দ্রমুখী ত্বরণ (a_c) কাজ করছে
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 600 185"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label={meta.title}
          >
            {/* Road */}
            <line
              x1={24}
              y1={138}
              x2={576}
              y2={138}
              stroke="currentColor"
              strokeOpacity={0.35}
              strokeWidth={2.5}
            />

            {/* Traffic light for positive acceleration */}
            {mode === "positive" ? (
              <g transform="translate(30, 58)">
                <rect x={0} y={0} width={18} height={38} rx={4} fill="#1e293b" />
                <circle className="signal-red" cx={9} cy={11} r={5} fill="#ef4444" />
                <circle className="signal-green" cx={9} cy={27} r={5} fill="#10b981" />
                <line x1={9} y1={38} x2={9} y2={80} stroke="currentColor" strokeOpacity={0.4} strokeWidth={2} />
              </g>
            ) : null}

            {/* Red Traffic Light ahead for deceleration */}
            {mode === "deceleration" ? (
              <g transform="translate(532, 58)">
                <rect x={0} y={0} width={20} height={42} rx={4} fill="#1e293b" />
                <circle cx={10} cy={12} r={5.5} fill="#ef4444" />
                <circle cx={10} cy={29} r={5.5} fill="#10b981" opacity={0.2} />
                <line x1={10} y1={42} x2={10} y2={80} stroke="currentColor" strokeOpacity={0.45} strokeWidth={2.5} />
                <text x={10} y={-8} textAnchor="middle" fontSize={10} fill="#ef4444" fontWeight={700}>
                  ট্রাফিক লাইট!
                </text>
              </g>
            ) : null}

            {/* Strobe Distance Markers */}
            {(mode === "uniform"
              ? [
                  { x: 52, label: "০s (০m)" },
                  { x: 174, label: "১s (৪০m)" },
                  { x: 296, label: "২s (৮০m)" },
                  { x: 418, label: "৩s (১২০m)" },
                  { x: 540, label: "৪s (১৬০m)" },
                ]
              : mode === "positive"
                ? [
                    { x: 64, label: "০s (০ m)" },
                    { x: 118, label: "১s (+১০ m)" },
                    { x: 279, label: "২s (+১৫ m)" },
                    { x: 548, label: "৩s (+২৫ m)" },
                  ]
                : [
                    { x: 56, label: "০s (৪০ m/s)" },
                    { x: 287, label: "১s (২০ m/s)" },
                    { x: 426, label: "২s (০ m/s)" },
                    { x: 472, label: "থামল" },
                  ]
            ).map((m, idx) => (
              <g key={idx} className={`bike-marker bike-marker-${idx}`}>
                <circle cx={m.x} cy={138} r={4.5} fill="#64748b" />
                <text
                  x={m.x}
                  y={160}
                  textAnchor="middle"
                  fontSize={9.5}
                  fill="currentColor"
                  opacity={0.75}
                >
                  {m.label}
                </text>
              </g>
            ))}

            {/* Riyad on Motorbike + Vectors */}
            <g className="riyad-bike">
              {/* Velocity vector */}
              <g transform="translate(0, -32)" className="v-arrow">
                <line x1={0} y1={0} x2={48} y2={0} stroke="#2563eb" strokeWidth={2.5} />
                <polygon points="54,0 45,-4 45,4" fill="#2563eb" />
                <text x={56} y={4} fontSize={10.5} fill="#2563eb" fontWeight={700}>
                  v⃗
                </text>
              </g>

              {/* Acceleration vector */}
              {mode === "positive" ? (
                <g transform="translate(0, -52)">
                  <line x1={0} y1={0} x2={40} y2={0} stroke="#10b981" strokeWidth={2.5} />
                  <polygon points="46,0 37,-4 37,4" fill="#10b981" />
                  <text x={48} y={4} fontSize={10.5} fill="#10b981" fontWeight={700}>
                    a⃗ = +৪
                  </text>
                </g>
              ) : mode === "deceleration" ? (
                <g transform="translate(0, -52)">
                  <line x1={0} y1={0} x2={-42} y2={0} stroke="#ef4444" strokeWidth={2.5} />
                  <polygon points="-48,0 -39,-4 -39,4" fill="#ef4444" />
                  <text x={-76} y={4} fontSize={10.5} fill="#ef4444" fontWeight={700}>
                    a⃗ = −৪
                  </text>
                </g>
              ) : null}

              <MotorbikeSvg
                braking={mode === "deceleration"}
                boosting={mode === "positive"}
              />
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}
