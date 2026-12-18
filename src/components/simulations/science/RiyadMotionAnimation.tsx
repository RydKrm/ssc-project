"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export type MotionSceneMode =
  | "rectilinear"
  | "circular"
  | "periodic"
  | "vibratory"
  | "distance-displacement";

interface RiyadMotionAnimationProps {
  mode: MotionSceneMode;
}

const META: Record<
  MotionSceneMode,
  { badge: string; title: string; subtitle: string; stat: string }
> = {
  rectilinear: {
    badge: "গল্প ১ · সরলরৈখিক গতি (Rectilinear Motion)",
    title: "সোজা হাইওয়েতে রিয়াদের বাইক",
    subtitle: "বস্তু যখন একদম সোজা সরলরেখা বরাবর চলে, তখন তাকে সরলরৈখিক গতি বলে।",
    stat: "পথ: সরলরেখা",
  },
  circular: {
    badge: "গল্প ২ · ঘূর্ণন / বৃত্তাকার গতি (Circular Motion)",
    title: "গোলচত্বরের মিনারকে কেন্দ্র করে রিয়াদের ঘোরা",
    subtitle: "মিনারের সাপেক্ষে দূরত্ব (r) স্থির, কিন্তু পাশের গাছের সাপেক্ষে রিয়াদের অবস্থান বদলাচ্ছে।",
    stat: "মিনার থেকে r = ধ্রুবক",
  },
  periodic: {
    badge: "গল্প ৩ · পর্যাবৃত্ত গতি (Periodic Motion)",
    title: "কলেজে রিয়াদের মাথার ওপর ঘূর্ণায়মান সিলিং ফ্যান",
    subtitle: "ফ্যানের লাল বিন্দুটি নির্দিষ্ট সময় পরপর একই দিক থেকে মার্কার অতিক্রম করছে।",
    stat: "পর্যায়কাল T = ধ্রুবক",
  },
  vibratory: {
    badge: "গল্প ৪ · স্পন্দন গতি (Vibratory Motion)",
    title: "কলেজ থেকে ফেরার পথে স্প্রিংয়ের দোলন",
    subtitle: "সাম্যাবস্থার (O) একপাশে অর্ধেক সময় এবং বিপরীত পাশে বাকি অর্ধেক সময় দুলছে।",
    stat: "সাম্যাবস্থার দু'পাশে দোলন",
  },
  "distance-displacement": {
    badge: "গল্প ৫ · দূরত্ব বনাম সরণ (Distance vs Displacement)",
    title: "কলেজ থেকে খেলার মাঠ ঘুরে বাড়ি ফেরা",
    subtitle: "কলেজ → মাঠ (১০০ m) + মাঠ → বাড়ি (১০০ m) = মোট দূরত্ব ২০০ m, আর সোজা সরণ ১৫০ m।",
    stat: "দূরত্ব ২০০ m · সরণ ১৫০ m",
  },
};

function MiniBike() {
  return (
    <g>
      <g transform="translate(-13, 9)" className="m-wheel">
        <circle r={6.5} fill="none" stroke="currentColor" strokeWidth={2.2} />
        <line x1={-4.5} y1={0} x2={4.5} y2={0} stroke="currentColor" strokeWidth={1.1} />
        <line x1={0} y1={-4.5} x2={0} y2={4.5} stroke="currentColor" strokeWidth={1.1} />
      </g>
      <g transform="translate(14, 9)" className="m-wheel">
        <circle r={6.5} fill="none" stroke="currentColor" strokeWidth={2.2} />
        <line x1={-4.5} y1={0} x2={4.5} y2={0} stroke="currentColor" strokeWidth={1.1} />
        <line x1={0} y1={-4.5} x2={0} y2={4.5} stroke="currentColor" strokeWidth={1.1} />
      </g>
      <path d="M -16 4 L -5 -4 L 8 -4 L 15 5 L 9 7 L -13 7 Z" fill="#2563eb" />
      <line x1={6} y1={-4} x2={11} y2={-10} stroke="currentColor" strokeWidth={2} />
      <circle cx={14} cy={-5} r={2.2} fill="#fbbf24" />
      <circle cx={-1} cy={-15} r={4.5} fill="#f59e0b" />
      <path d="M -4 -10 L 4 -10 L 6 -3 L -4 -2 Z" fill="#1e293b" />
    </g>
  );
}

function buildSpringPath(lengthPx: number, coils = 7, width = 14): string {
  const topAnchor = 10;
  const usable = Math.max(24, lengthPx - topAnchor);
  const step = usable / (coils * 2);
  let d = `M 0 0 L 0 ${topAnchor}`;
  for (let i = 1; i <= coils * 2; i++) {
    const y = topAnchor + i * step;
    const x = i % 2 === 1 ? width : -width;
    if (i === coils * 2) {
      d += ` L 0 ${y.toFixed(1)}`;
    } else {
      d += ` L ${x} ${y.toFixed(1)}`;
    }
  }
  return d;
}

export function RiyadMotionAnimation({ mode }: RiyadMotionAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [vibProgress, setVibProgress] = useState(0); // 0..1 across one full period T
  const [vibStage, setVibStage] = useState<"rest" | "pull" | "osc">("rest");
  const [vibPullLen, setVibPullLen] = useState(84);
  const [bikeAngleDeg, setBikeAngleDeg] = useState(0);
  const [fanDeg, setFanDeg] = useState(0);
  const [fanCycles, setFanCycles] = useState(0);

  const meta = META[mode];

  useGSAP(
    () => {
      if (mode === "rectilinear") {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
        gsap.set(".rect-bike", { x: 60, y: 118 });
        gsap.set(".rect-trail", { attr: { x2: 60 } });

        tl.to(".rect-bike", { x: 530, duration: 2.8, ease: "power1.inOut" })
          .to(
            ".rect-trail",
            { attr: { x2: 530 }, duration: 2.8, ease: "power1.inOut" },
            "<"
          )
          .to(
            ".m-wheel",
            {
              rotation: 900,
              transformOrigin: "center",
              duration: 2.8,
              ease: "power1.inOut",
            },
            "<"
          );

        tlRef.current = tl;
      } else if (mode === "circular") {
        const proxy = { deg: 0 };
        const tl = gsap.timeline({ repeat: -1 });
        tl.to(proxy, {
          deg: 360,
          duration: 4.5,
          ease: "none",
          onUpdate: () => setBikeAngleDeg(proxy.deg),
        });
        tlRef.current = tl;
      } else if (mode === "periodic") {
        const proxy = { deg: 0 };
        const tl = gsap.timeline({
          repeat: -1,
          onRepeat: () => {
            setFanCycles((c) => c + 1);
            gsap.fromTo(
              ".fan-pass-flash",
              { scale: 0.8, opacity: 0.95 },
              { scale: 2.2, opacity: 0, duration: 0.5, ease: "power2.out" }
            );
          },
        });
        tl.to(proxy, {
          deg: 360,
          duration: 2.4,
          ease: "none",
          onUpdate: () => setFanDeg(proxy.deg),
        });
        tlRef.current = tl;
      } else if (mode === "vibratory") {
        // 1. Start at Equilibrium (O) for 1.2s, 2. Pull to start (0.8s), 3. Loop slowly (5.2s per period T)
        const proxy = { len: 84, p: 0 };
        const master = gsap.timeline();

        master
          .call(() => {
            setVibStage("rest");
            setVibPullLen(84);
            setVibProgress(0);
          })
          .to({}, { duration: 1.2 })
          .call(() => setVibStage("pull"))
          .to(proxy, {
            len: 46,
            duration: 0.85,
            ease: "power1.inOut",
            onUpdate: () => setVibPullLen(proxy.len),
          })
          .call(() => setVibStage("osc"));

        const loopTl = gsap.timeline({ repeat: -1 });
        loopTl.to(proxy, {
          p: 1,
          duration: 5.2,
          ease: "none",
          onUpdate: () => setVibProgress(proxy.p),
        });

        master.add(loopTl);
        tlRef.current = master;
      } else if (mode === "distance-displacement") {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.0 });
        gsap.set(".dd-bike", { x: 70, y: 130 });
        gsap.set(".dd-disp-arrow", { opacity: 0.15 });

        tl.to(".dd-bike", { x: 292, y: 45, duration: 1.6, ease: "power1.inOut" })
          .to(".dd-bike", { x: 515, y: 130, duration: 1.6, ease: "power1.inOut" })
          .to(".dd-disp-arrow", { opacity: 1, duration: 0.5, ease: "power2.out" })
          .to(
            ".m-wheel",
            {
              rotation: 900,
              transformOrigin: "center",
              duration: 3.0,
              ease: "none",
            },
            0
          );

        tlRef.current = tl;
      }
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
    setFanCycles(0);
    tl.restart();
    setIsPlaying(true);
  }

  // Circular coordinates for Riyad relative to Minar (225, 110) and Tree (495, 110)
  const rad = (bikeAngleDeg * Math.PI) / 180;
  const minarCx = 225;
  const minarCy = 110;
  const orbitR = 72;
  const bikeCx = minarCx + Math.cos(rad) * orbitR;
  const bikeCy = minarCy + Math.sin(rad) * orbitR;
  const treeX = 485;
  const treeY = 110;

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
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-accent">
            {meta.stat}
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
        {mode === "rectilinear" ? (
          <svg
            viewBox="0 0 600 180"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="সোজা পথে রিয়াদের বাইকের সরলরৈখিক গতি"
          >
            <line
              x1={28}
              y1={134}
              x2={572}
              y2={134}
              stroke="currentColor"
              strokeOpacity={0.35}
              strokeWidth={2.5}
            />
            <g transform="translate(56, 54)">
              <line x1={0} y1={0} x2={0} y2={80} stroke="#64748b" strokeWidth={3} />
              <line x1={-10} y1={8} x2={10} y2={8} stroke="#64748b" strokeWidth={2} />
              <text x={0} y={-8} textAnchor="middle" fontSize={10} fill="currentColor" opacity={0.75}>
                খাম্বা (প্রসঙ্গ বিন্দু)
              </text>
            </g>
            <line
              className="rect-trail"
              x1={60}
              y1={122}
              x2={60}
              y2={122}
              stroke="#2563eb"
              strokeWidth={3}
              strokeDasharray="5 4"
            />
            <g className="rect-bike">
              <MiniBike />
            </g>
          </svg>
        ) : mode === "circular" ? (
          <svg
            viewBox="0 0 600 220"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="গোলচত্বরের মিনারকে কেন্দ্র করে রিয়াদের ঘূর্ণন ও পাশের গাছের সাপেক্ষে অবস্থান পরিবর্তন"
          >
            {/* Roundabout road */}
            <circle
              cx={minarCx}
              cy={minarCy}
              r={orbitR}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.12}
              strokeWidth={24}
            />
            <circle
              cx={minarCx}
              cy={minarCy}
              r={orbitR}
              fill="none"
              stroke="#2563eb"
              strokeOpacity={0.45}
              strokeDasharray="5 4"
              strokeWidth={1.75}
            />

            {/* Minar (Monument) at center */}
            <g transform={`translate(${minarCx}, ${minarCy})`}>
              <circle r={24} fill="#10b981" fillOpacity={0.16} stroke="#10b981" strokeWidth={1.5} />
              <polygon points="-7,10 0,-14 7,10" fill="#10b981" />
              <text x={0} y={22} textAnchor="middle" fontSize={9.5} fill="#10b981" fontWeight={700}>
                মিনার (O)
              </text>
            </g>

            {/* Side Object (Tree / Pole outside roundabout) */}
            <g transform={`translate(${treeX}, ${treeY})`}>
              <rect x={-3} y={2} width={6} height={16} fill="#78350f" />
              <circle cx={0} cy={-6} r={16} fill="#10b981" fillOpacity={0.85} />
              <text x={0} y={32} textAnchor="middle" fontSize={10} fill="currentColor" fontWeight={600}>
                পাশের গাছ (বাইরের বস্তু)
              </text>
            </g>

            {/* Constant radius line to Minar */}
            <line
              x1={minarCx}
              y1={minarCy}
              x2={bikeCx}
              y2={bikeCy}
              stroke="#10b981"
              strokeWidth={2}
            />
            <text
              x={(minarCx + bikeCx) / 2}
              y={(minarCy + bikeCy) / 2 - 6}
              textAnchor="middle"
              fontSize={9.5}
              fill="#10b981"
              fontWeight={700}
            >
              r = ধ্রুবক
            </text>

            {/* Changing distance line to Side Tree */}
            <line
              x1={bikeCx}
              y1={bikeCy}
              x2={treeX}
              y2={treeY}
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="4 3"
            />
            <text
              x={(bikeCx + treeX) / 2}
              y={(bikeCy + treeY) / 2 - 8}
              textAnchor="middle"
              fontSize={9.5}
              fill="#f59e0b"
              fontWeight={700}
            >
              দূরত্ব বদলাচ্ছে!
            </text>

            {/* Riyad's Bike dot */}
            <circle cx={bikeCx} cy={bikeCy} r={8.5} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
            <text x={bikeCx} y={bikeCy - 12} textAnchor="middle" fontSize={9.5} fill="#2563eb" fontWeight={700}>
              রিয়াদ
            </text>
          </svg>
        ) : mode === "periodic" ? (
          <svg
            viewBox="0 0 600 220"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="কলেজে রিয়াদের মাথার ওপর ঘূর্ণায়মান সিলিং ফ্যান — পর্যাবৃত্ত গতি"
          >
            <g transform="translate(275, 110)">
              {/* Circular sweep guide */}
              <circle
                r={76}
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.22}
                strokeDasharray="5 4"
                strokeWidth={1.5}
              />

              {/* Fixed Reference Marker at top (0, -76) */}
              <g transform="translate(0, -76)">
                <circle
                  className="fan-pass-flash"
                  r={9}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  opacity={0}
                />
                <polygon points="0,4 -6,-10 6,-10" fill="#10b981" />
                <text x={14} y={-2} fontSize={10} fill="#10b981" fontWeight={700}>
                  নির্দিষ্ট বিন্দু (প্রতি T সে. পরপর ফেরে)
                </text>
              </g>

              {/* Centered Rotating 3-blade ceiling fan */}
              <g transform={`rotate(${fanDeg})`}>
                {[0, 120, 240].map((deg) => (
                  <g key={deg} transform={`rotate(${deg})`}>
                    <rect
                      x={-9}
                      y={-78}
                      width={18}
                      height={66}
                      rx={8}
                      fill="#2563eb"
                      fillOpacity={0.22}
                      stroke="#2563eb"
                      strokeWidth={1.8}
                    />
                  </g>
                ))}
                {/* Tracked red dot on blade 1 */}
                <circle cx={0} cy={-74} r={6} fill="#ef4444" stroke="#ffffff" strokeWidth={1.5} />
                {/* Fan center hub */}
                <circle r={14} fill="#1e293b" stroke="#2563eb" strokeWidth={2} />
              </g>
            </g>
            <text x="18" y="24" fontSize="10.5" fill="currentColor" opacity={0.75}>
              ফ্যানের লাল বিন্দুটি প্রতি পূর্ণ ঘূর্ণনে একই দিক থেকে সবুজ তীর অতিক্রম করে
            </text>
            <text x="580" y="204" textAnchor="end" fontSize="10.5" fill="#2563eb" fontWeight={700}>
              পূর্ণ ঘূর্ণন: {toBanglaDigits(fanCycles)} বার
            </text>
          </svg>
        ) : mode === "vibratory" ? (
          (() => {
            const isRest = vibStage === "rest";
            const isPull = vibStage === "pull";
            const isOsc = vibStage === "osc";
            const isFirstHalf = isOsc && vibProgress < 0.5;
            const springLen = isRest
              ? 84
              : isPull
                ? vibPullLen
                : 84 - 38 * Math.cos(2 * Math.PI * vibProgress);
            const arrowColor = isFirstHalf ? "#f59e0b" : "#10b981";
            const halfWidth = 220;
            const barStart = 80;
            const firstHalfFill = isOsc
              ? Math.min(1, vibProgress / 0.5) * halfWidth
              : 0;
            const secondHalfFill =
              !isOsc || isFirstHalf
                ? 0
                : ((vibProgress - 0.5) / 0.5) * halfWidth;

            return (
              <svg
                viewBox="0 0 600 245"
                className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
                role="img"
                aria-label="স্প্রিংয়ের স্পন্দন গতি: প্রথমে সাম্যাবস্থা ও পরে পর্যায়কালের অর্ধেক সময় একদিকে এবং বাকি অর্ধেক বিপরীত দিকে"
              >
                {/* Ceiling support */}
                <line
                  x1={165}
                  y1={20}
                  x2={295}
                  y2={20}
                  stroke="currentColor"
                  strokeOpacity={0.5}
                  strokeWidth={4}
                />

                {/* Equilibrium line (O) */}
                <line
                  x1={95}
                  y1={20 + 84 + 16}
                  x2={355}
                  y2={20 + 84 + 16}
                  stroke="currentColor"
                  strokeOpacity={isRest ? 0.65 : 0.35}
                  strokeDasharray="5 4"
                  strokeWidth={isRest ? 2 : 1.5}
                />
                <text
                  x={90}
                  y={20 + 84 + 20}
                  textAnchor="end"
                  fontSize={10}
                  fill="currentColor"
                  opacity={isRest ? 0.95 : 0.75}
                  fontWeight={600}
                >
                  সাম্যাবস্থা (O)
                </text>

                {/* Dynamic Zigzag Spring & Mass */}
                <g transform="translate(230, 20)">
                  <path
                    d={buildSpringPath(springLen)}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                  />
                  <g transform={`translate(0, ${springLen})`}>
                    <rect x={-22} y={0} width={44} height={32} rx={7} fill="#2563eb" />
                    <text x={0} y={20} textAnchor="middle" fontSize={11} fill="#ffffff" fontWeight={700}>
                      ভর m
                    </text>

                    {isRest ? (
                      <text x={32} y={20} fontSize={10.5} fill="#64748b" fontWeight={700}>
                        সাম্যাবস্থায় স্থির (শুরু)
                      </text>
                    ) : isPull ? (
                      <text x={32} y={20} fontSize={10.5} fill="#2563eb" fontWeight={700}>
                        টেনে ছেড়ে দেওয়া হলো...
                      </text>
                    ) : (
                      <g transform="translate(40, 16)">
                        <line
                          x1={0}
                          y1={isFirstHalf ? -16 : 16}
                          x2={0}
                          y2={isFirstHalf ? 16 : -16}
                          stroke={arrowColor}
                          strokeWidth={3.2}
                          strokeLinecap="round"
                        />
                        <polygon
                          points={
                            isFirstHalf
                              ? "0,22 -5.5,11 5.5,11"
                              : "0,-22 -5.5,-11 5.5,-11"
                          }
                          fill={arrowColor}
                        />
                        <text
                          x={12}
                          y={4}
                          fontSize={10.5}
                          fill={arrowColor}
                          fontWeight={700}
                        >
                          {isFirstHalf ? "নিচে নামছে ↓" : "বিপরীত দিকে (উপরে) ↑"}
                        </text>
                      </g>
                    )}
                  </g>
                </g>

                {/* Right-side T/2 Status Cards */}
                <g transform="translate(415, 32)">
                  <rect
                    x={0}
                    y={0}
                    width={165}
                    height={52}
                    rx={8}
                    fill="#f59e0b"
                    fillOpacity={isFirstHalf ? 0.16 : 0.04}
                    stroke="#f59e0b"
                    strokeOpacity={isFirstHalf ? 0.9 : 0.25}
                    strokeWidth={isFirstHalf ? 2 : 1}
                  />
                  <text x={12} y={20} fontSize={10.5} fill="#f59e0b" fontWeight={700}>
                    ১ম অর্ধেক (০ → T/২)
                  </text>
                  <text x={12} y={38} fontSize={10} fill="currentColor" opacity={isFirstHalf ? 0.95 : 0.55}>
                    বস্তুটি নিচের দিকে যাচ্ছে ↓
                  </text>

                  <rect
                    x={0}
                    y={64}
                    width={165}
                    height={52}
                    rx={8}
                    fill="#10b981"
                    fillOpacity={isOsc && !isFirstHalf ? 0.16 : 0.04}
                    stroke="#10b981"
                    strokeOpacity={isOsc && !isFirstHalf ? 0.9 : 0.25}
                    strokeWidth={isOsc && !isFirstHalf ? 2 : 1}
                  />
                  <text x={12} y={84} fontSize={10.5} fill="#10b981" fontWeight={700}>
                    ২য় অর্ধেক (T/২ → T)
                  </text>
                  <text x={12} y={102} fontSize={10} fill="currentColor" opacity={isOsc && !isFirstHalf ? 0.95 : 0.55}>
                    বাকি সময় বিপরীত দিকে ↑
                  </text>
                </g>

                {/* Bottom Period T Progress Bar (0 -> T/2 -> T) */}
                <g transform={`translate(${barStart}, 202)`}>
                  <rect x={0} y={0} width={halfWidth * 2} height={10} rx={5} fill="currentColor" fillOpacity={0.12} />
                  <rect x={0} y={0} width={firstHalfFill} height={10} rx={5} fill="#f59e0b" />
                  <rect x={halfWidth} y={0} width={secondHalfFill} height={10} rx={5} fill="#10b981" />
                  <line x1={halfWidth} y1={-5} x2={halfWidth} y2={15} stroke="currentColor" strokeOpacity={0.6} strokeWidth={1.5} />

                  <text x={0} y={26} fontSize={9.5} fill="currentColor" opacity={0.7}>
                    ০
                  </text>
                  <text x={halfWidth} y={26} textAnchor="middle" fontSize={9.5} fill="currentColor" fontWeight={700}>
                    T/২ (দিক বদল)
                  </text>
                  <text x={halfWidth * 2} y={26} textAnchor="end" fontSize={9.5} fill="currentColor" opacity={0.7}>
                    T (১ পূর্ণ দোলন)
                  </text>
                </g>
              </svg>
            );
          })()
        ) : (
          /* Distance vs Displacement: College -> Playground (100m) -> Home (100m), Straight = 150m */
          <svg
            viewBox="0 0 600 195"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="কলেজ থেকে খেলার মাঠ ঘুরে বাড়ি ফেরা: দূরত্ব ২০০ মিটার বনাম সরণ ১৫০ মিটার"
          >
            {/* Actual path College -> Playground -> Home (100m + 100m = 200m) */}
            <polyline
              points="70,130 292,45 515,130"
              fill="none"
              stroke="#f59e0b"
              strokeWidth={3}
              strokeDasharray="6 4"
            />

            {/* Segment labels */}
            <text x={165} y={76} textAnchor="middle" fontSize={10} fill="#f59e0b" fontWeight={700}>
              ১০০ m
            </text>
            <text x={420} y={76} textAnchor="middle" fontSize={10} fill="#f59e0b" fontWeight={700}>
              ১০০ m
            </text>

            {/* Straight displacement arrow College -> Home (150m) */}
            <g className="dd-disp-arrow">
              <line x1={70} y1={130} x2={505} y2={130} stroke="#10b981" strokeWidth={3} />
              <polygon points="515,130 503,125 503,135" fill="#10b981" />
              <text x={292} y={154} textAnchor="middle" fontSize={11} fill="#10b981" fontWeight={700}>
                সরণ (কলেজ → বাড়ি সোজা পথ) = ১৫০ m
              </text>
            </g>

            {/* Waypoints */}
            <circle cx={70} cy={130} r={6} fill="#2563eb" />
            <text x={70} y={155} textAnchor="middle" fontSize={10.5} fill="currentColor" fontWeight={600}>
              কলেজ
            </text>

            <circle cx={292} cy={45} r={5.5} fill="#f59e0b" />
            <text x={292} y={28} textAnchor="middle" fontSize={10.5} fill="#f59e0b" fontWeight={600}>
              খেলার মাঠ (মোট দূরত্ব = ২০০ m)
            </text>

            <circle cx={515} cy={130} r={6} fill="#10b981" />
            <text x={515} y={155} textAnchor="middle" fontSize={10.5} fill="currentColor" fontWeight={600}>
              বাড়ি
            </text>

            <g className="dd-bike">
              <MiniBike />
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}
