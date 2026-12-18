"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type FrictionType = "static" | "sliding" | "rolling" | "fluid";

const TABS: Array<{ id: FrictionType; label: string; desc: string }> = [
  {
    id: "static",
    label: "১. স্থিতি ঘর্ষণ",
    desc: "বাক্সে ধাক্কা দেওয়া হচ্ছে (২০ N), কিন্তু বিপরীত স্থিতি ঘর্ষণ (২০ N) থাকায় বাক্সটি স্থির আছে!",
  },
  {
    id: "sliding",
    label: "২. পিছলানো ঘর্ষণ",
    desc: "মেঝের সাথে তল ঘষে ঘষে চলায় পিছলানো ঘর্ষণের মান বেশি — তাই বাক্সটি ধীরে এগোয়।",
  },
  {
    id: "rolling",
    label: "৩. আবর্ত ঘর্ষণ",
    desc: "নিচে চাকা থাকায় ঘর্ষণ অনেক কমে গেছে — একই বলে বাক্সটি খুব দ্রুত এগিয়ে যায়!",
  },
  {
    id: "fluid",
    label: "৪. প্রবাহী ঘর্ষণ",
    desc: "পানি বা বাতাসের ভেতর দিয়ে চলার সময় প্রবাহী পদার্থ গতির বিপরীতে প্রবাহী ঘর্ষণ দেয়।",
  },
];

interface FrictionTypesLabProps {
  mode?: FrictionType;
}

export function FrictionTypesLab({ mode }: FrictionTypesLabProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [selectedType, setSelectedType] = useState<FrictionType>(mode ?? "static");
  const type = mode ?? selectedType;
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const activeTab = TABS.find((t) => t.id === type) ?? TABS[0];

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.3,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 3.8,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [type], revertOnUpdate: true }
  );

  const state = useMemo(() => {
    if (type === "static") {
      // Ramp push force 0 -> 20 N, teeth stay interlocked with tiny elastic strain
      const pushN = Math.round(4 + prog * 16); // 4..20 N
      const arrowLen = 20 + (pushN / 20) * 48; // 20..68 px
      const strainX = Math.sin(prog * Math.PI * 8) * (0.4 + prog * 1.1);
      return { boxX: 280 + strainX, wheelAngle: 0, dropY: 0, pushN, arrowLen };
    }
    if (type === "sliding") {
      // Box slides across rough floor ridges with slight vertical bob
      const x = 135 + prog * 255;
      const bobY = Math.abs(Math.sin(prog * Math.PI * 14)) * 2.5;
      return { boxX: x, wheelAngle: 0, dropY: bobY, pushN: 25, arrowLen: 44 };
    }
    if (type === "rolling") {
      // Fast movement with spinning wheels
      return { boxX: 110 + prog * 360, wheelAngle: prog * 720, dropY: 0, pushN: 25, arrowLen: 22 };
    }
    // fluid: parachute falling slowly at terminal-like gentle speed
    return { boxX: 280 + Math.sin(prog * Math.PI * 2) * 12, wheelAngle: 0, dropY: 32 + prog * 88, pushN: 0, arrowLen: 0 };
  }, [type, prog]);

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
            GSAP অ্যানিমেশন · {mode ? activeTab.label : "ঘর্ষণ বলের ৪টি প্রকারভেদ"}
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {mode ? activeTab.desc : "স্থিতি, পিছলানো, আবর্ত ও প্রবাহী ঘর্ষণ কীভাবে কাজ করে"}
          </h4>
        </div>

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
      </div>

      {/* Tabs (hidden when a fixed mode is passed) */}
      {!mode ? (
        <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedType(tab.id)}
              className={cn(
                "rounded-lg border px-2.5 py-1 text-xs transition-colors",
                type === tab.id
                  ? "border-accent bg-accent/10 font-semibold text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      ) : null}

      {/* Stage */}
      <div className="space-y-2 p-4">
        {type === "static" ? (
          <svg
            viewBox="0 0 560 190"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="স্থিতি ঘর্ষণে দুটি তলের খাঁজ একে অপরের ভেতর ঢুকে আটকে থাকার দৃশ্য"
          >
            {/* Top live status */}
            <text x={280} y={20} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
              প্রযুক্ত বল F = {toBanglaDigits(state.pushN)} N ↔ স্থিতি ঘর্ষণ fₛ = {toBanglaDigits(state.pushN)} N (নিট বল = ০, তাই বাক্স স্থির!)
            </text>

            {/* Bottom floor with top jagged teeth */}
            <path
              d="M 40 165 L 40 132 L 190 132 L 200 120 L 210 132 L 220 120 L 230 132 L 240 120 L 250 132 L 260 120 L 270 132 L 280 120 L 290 132 L 300 120 L 310 132 L 320 120 L 330 132 L 340 120 L 350 132 L 360 120 L 370 132 L 520 132 L 520 165 Z"
              fill="#64748b"
              fillOpacity={0.75}
              stroke="#334155"
              strokeWidth={1.2}
            />
            <text x={280} y={154} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#ffffff">
              মেঝের তলের খাঁজ (দুটি তল একে অপরের ভেতর ঢুকে আটকে আছে)
            </text>

            {/* Box with bottom jagged teeth interlocking into floor */}
            <g transform={`translate(${state.boxX - 280}, 0)`}>
              <path
                d="M 195 52 L 365 52 L 365 122 L 360 133 L 350 122 L 340 133 L 330 122 L 320 133 L 310 122 L 300 133 L 290 122 L 280 133 L 270 122 L 260 133 L 250 122 L 240 133 L 230 122 L 220 133 L 210 122 L 200 133 L 195 122 Z"
                fill="#2563eb"
                fillOpacity={0.9}
                stroke="#1d4ed8"
                strokeWidth={1.4}
              />
              <text x={280} y={88} textAnchor="middle" fontSize={11} fontWeight="bold" fill="#ffffff">
                ভারী বাক্স (স্থির)
              </text>

              {/* Interlocking stress points */}
              {[210, 230, 250, 270, 290, 310, 330, 350].map((cx) => (
                <circle key={cx} cx={cx} cy={127} r={3.2} fill="#f59e0b" />
              ))}

              {/* Applied Force Arrow (Right) */}
              <line x1={372} y1={84} x2={372 + state.arrowLen} y2={84} stroke="#10b981" strokeWidth={3.2} strokeLinecap="round" />
              <polygon
                points={`${372 + state.arrowLen},79 ${381 + state.arrowLen},84 ${372 + state.arrowLen},89`}
                fill="#10b981"
              />
              <text x={376 + state.arrowLen * 0.55} y={73} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#059669">
                প্রযুক্ত বল ({toBanglaDigits(state.pushN)} N)
              </text>

              {/* Equal & Opposite Static Friction Arrow (Left at contact teeth) */}
              <line x1={188} y1={122} x2={188 - state.arrowLen} y2={122} stroke="#e11d48" strokeWidth={3.2} strokeLinecap="round" />
              <polygon
                points={`${188 - state.arrowLen},117 ${179 - state.arrowLen},122 ${188 - state.arrowLen},127`}
                fill="#e11d48"
              />
              <text x={184 - state.arrowLen * 0.55} y={110} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
                স্থিতি ঘর্ষণ ({toBanglaDigits(state.pushN)} N)
              </text>
            </g>
          </svg>
        ) : type === "sliding" ? (
          <svg
            viewBox="0 0 560 190"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="পিছলানো ঘর্ষণে তলের খাঁজের ওপর দিয়ে বাক্স ঘষে চলার দৃশ্য"
          >
            <text x={280} y={20} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
              প্রযুক্ত বল F = ২৫ N &gt; পিছলানো ঘর্ষণ fₖ = ১৫ N (নিট বল +১০ N → বাক্স ঘষে এগোচ্ছে!)
            </text>

            {/* Rough floor with ridges */}
            <path
              d="M 40 165 L 40 132 L 70 132 L 80 123 L 90 132 L 100 123 L 110 132 L 120 123 L 130 132 L 140 123 L 150 132 L 160 123 L 170 132 L 180 123 L 190 132 L 200 123 L 210 132 L 220 123 L 230 132 L 240 123 L 250 132 L 260 123 L 270 132 L 280 123 L 290 132 L 300 123 L 310 132 L 320 123 L 330 132 L 340 123 L 350 132 L 360 123 L 370 132 L 380 123 L 390 132 L 400 123 L 410 132 L 420 123 L 430 132 L 440 123 L 450 132 L 460 123 L 470 132 L 480 123 L 490 132 L 520 132 L 520 165 Z"
              fill="#64748b"
              fillOpacity={0.75}
              stroke="#334155"
              strokeWidth={1.2}
            />
            <text x={280} y={154} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#ffffff">
              খাঁজের চূড়াগুলোর ওপর দিয়ে দ্রুত পিছলে যাচ্ছে (আগে থেকে ঘর্ষণ কিছুটা কম)
            </text>

            {/* Sliding Box */}
            <g transform={`translate(${state.boxX - 280}, ${-state.dropY})`}>
              <path
                d="M 220 52 L 340 52 L 340 121 L 330 128 L 320 121 L 310 128 L 300 121 L 290 128 L 280 121 L 270 128 L 260 121 L 250 128 L 240 121 L 230 128 L 220 121 Z"
                fill="#2563eb"
                fillOpacity={0.92}
                stroke="#1d4ed8"
                strokeWidth={1.4}
              />
              <text x={280} y={88} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#ffffff">
                চলন্ত বাক্স
              </text>

              {/* Friction heat / rub dots */}
              {[235, 265, 295, 325].map((cx) => (
                <circle key={cx} cx={cx} cy={126} r={2.8} fill="#f97316" />
              ))}

              {/* Applied Force (Longer, 25 N) */}
              <line x1={346} y1={84} x2={412} y2={84} stroke="#10b981" strokeWidth={3.2} strokeLinecap="round" />
              <polygon points="412,79 421,84 412,89" fill="#10b981" />
              <text x={382} y={73} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#059669">
                প্রযুক্ত বল (২৫ N)
              </text>

              {/* Sliding Friction (Shorter, 15 N) */}
              <line x1={214} y1={118} x2={172} y2={118} stroke="#e11d48" strokeWidth={3} strokeLinecap="round" />
              <polygon points="172,113 163,118 172,123" fill="#e11d48" />
              <text x={190} y={107} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
                পিছলানো ঘর্ষণ (১৫ N)
              </text>
            </g>
          </svg>
        ) : type === "fluid" ? (
          <svg
            viewBox="0 0 560 190"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="প্যারাস্যুটে বাতাসের প্রবাহী ঘর্ষণের দৃশ্য"
          >
            <text x={280} y={20} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
              নিচে ওজন (W) ↔ উপরে বাতাসের প্রবাহী ঘর্ষণ (বাতাসের বাধায় প্যারাস্যুট ধীরে নামছে!)
            </text>

            {/* Air / fluid zone */}
            <rect x={36} y={32} width={488} height={142} rx={8} fill="#0284c7" fillOpacity={0.08} />

            {/* Air molecules pushing up against parachute */}
            {[170, 210, 250, 280, 310, 350, 390].map((ax, idx) => (
              <circle
                key={ax}
                cx={ax}
                cy={152 - ((idx * 19 + prog * 120) % 105)}
                r={2.8}
                fill="#0284c7"
                fillOpacity={0.45}
              />
            ))}

            {/* Parachute */}
            <g transform={`translate(${state.boxX}, ${state.dropY + 26})`}>
              <path d="M -32 0 A 32 24 0 0 1 32 0 Z" fill="#f59e0b" stroke="#d97706" strokeWidth={1.2} />
              <line x1={-27} y1={0} x2={-6} y2={24} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.3} />
              <line x1={27} y1={0} x2={6} y2={24} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.3} />
              <rect x={-9} y={24} width={18} height={15} rx={2.5} fill="#2563eb" />

              {/* Upward fluid friction arrow */}
              <line x1={0} y1={-6} x2={0} y2={-34} stroke="#e11d48" strokeWidth={3} strokeLinecap="round" />
              <polygon points="-4.5,-34 0,-42 4.5,-34" fill="#e11d48" />
              <text x={44} y={-20} fontSize={9.5} fontWeight="bold" fill="#e11d48">
                বাতাসের প্রবাহী ঘর্ষণ (f)
              </text>

              {/* Downward weight arrow */}
              <line x1={0} y1={42} x2={0} y2={64} stroke="#10b981" strokeWidth={2.8} strokeLinecap="round" />
              <polygon points="-4,64 0,71 4,64" fill="#10b981" />
              <text x={40} y={58} fontSize={9.5} fontWeight="bold" fill="#059669">
                ওজন (W = mg)
              </text>
            </g>
          </svg>
        ) : (
          <svg
            viewBox="0 0 560 190"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="আবর্ত ঘর্ষণে চাকা ঘুরে দ্রুত চলার দৃশ্য"
          >
            <text x={280} y={20} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
              প্রযুক্ত বল F = ২৫ N ↔ আবর্ত ঘর্ষণ fᵣ = ২ N (নিট বল +২৩ N → খুব সহজে দ্রুত চলছে!)
            </text>

            {/* Floor with ridges */}
            <path
              d="M 40 165 L 40 132 L 70 132 L 80 125 L 90 132 L 100 125 L 110 132 L 120 125 L 130 132 L 140 125 L 150 132 L 160 125 L 170 132 L 180 125 L 190 132 L 200 125 L 210 132 L 220 125 L 230 132 L 240 125 L 250 132 L 260 125 L 270 132 L 280 125 L 290 132 L 300 125 L 310 132 L 320 125 L 330 132 L 340 125 L 350 132 L 360 125 L 370 132 L 380 125 L 390 132 L 400 125 L 410 132 L 420 125 L 430 132 L 440 125 L 450 132 L 460 125 L 470 132 L 480 125 L 490 132 L 520 132 L 520 165 Z"
              fill="#64748b"
              fillOpacity={0.75}
              stroke="#334155"
              strokeWidth={1.2}
            />
            <text x={280} y={154} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#ffffff">
              চাকা শুধু ক্ষুদ্র বিন্দুতে স্পর্শ করে গড়িয়ে যায় — খাঁজে আটকায় না!
            </text>

            {/* Box with rolling wheels */}
            <g transform={`translate(${state.boxX}, 78)`}>
              <rect x={-38} y={-24} width={76} height={54} rx={5} fill="#2563eb" stroke="#1d4ed8" strokeWidth={1.4} />
              <text x={0} y={7} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#fff">
                চাকাযুক্ত বাক্স
              </text>

              {/* Left Wheel + tiny contact dot */}
              <g transform={`translate(-22, 37) rotate(${state.wheelAngle})`}>
                <circle r={10} fill="#0f172a" stroke="#e2e8f0" strokeWidth={2} />
                <line x1={-7} y1={0} x2={7} y2={0} stroke="#e2e8f0" strokeWidth={1.4} />
                <line x1={0} y1={-7} x2={0} y2={7} stroke="#e2e8f0" strokeWidth={1.4} />
              </g>
              <circle cx={-22} cy={47} r={2.5} fill="#10b981" />

              {/* Right Wheel + tiny contact dot */}
              <g transform={`translate(22, 37) rotate(${state.wheelAngle})`}>
                <circle r={10} fill="#0f172a" stroke="#e2e8f0" strokeWidth={2} />
                <line x1={-7} y1={0} x2={7} y2={0} stroke="#e2e8f0" strokeWidth={1.4} />
                <line x1={0} y1={-7} x2={0} y2={7} stroke="#e2e8f0" strokeWidth={1.4} />
              </g>
              <circle cx={22} cy={47} r={2.5} fill="#10b981" />

              {/* Applied force arrow (Long, 25 N) */}
              <line x1={44} y1={6} x2={110} y2={6} stroke="#10b981" strokeWidth={3.2} strokeLinecap="round" />
              <polygon points="110,1 119,6 110,11" fill="#10b981" />
              <text x={80} y={-5} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#059669">
                প্রযুক্ত বল (২৫ N)
              </text>

              {/* Rolling Friction arrow (Tiny, 2 N) */}
              <line x1={-44} y1={38} x2={-60} y2={38} stroke="#e11d48" strokeWidth={2.5} strokeLinecap="round" />
              <polygon points="-60,34 -68,38 -60,42" fill="#e11d48" />
              <text x={-64} y={27} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#e11d48">
                আবর্ত ঘর্ষণ (২ N)
              </text>
            </g>
          </svg>
        )}
        <p className="text-xs text-muted">{activeTab.desc}</p>
      </div>
    </div>
  );
}
