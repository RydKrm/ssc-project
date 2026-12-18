"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type MicroTab = "stretch" | "compress" | "polymer" | "clay";

export function IntermolecularElasticityLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [tab, setTab] = useState<MicroTab>("stretch");
  const [prog, setProg] = useState(0); // 0..1
  const [isPlaying, setIsPlaying] = useState(true);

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
        duration: 4.0,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [tab], revertOnUpdate: true }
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
    setProg(0);
    setIsPlaying(true);
    tlRef.current?.restart();
  }

  // Timeline:
  // 0.00..0.42: force applied (0 -> 1)
  // 0.42..0.58: hold at peak (1)
  // 0.58..1.00: released (1 -> 0 for elastic/compress/polymer; stays displaced for clay)
  let tVal = 0;
  let released = false;
  if (prog < 0.42) {
    tVal = prog / 0.42;
  } else if (prog < 0.58) {
    tVal = 1;
  } else {
    released = true;
    const rt = (prog - 0.58) / 0.42;
    if (tab === "clay") {
      tVal = 1 - rt * 0.15; // permanent rearrangement remains!
    } else {
      tVal = Math.max(0, 1 - rt * 1.15);
    }
  }

  const statusText =
    tab === "stretch"
      ? released
        ? "টান সরানো হলো → প্রত্যাবর্তী বল (Restoring Force) পরমাণুগুলোকে সাম্যাবস্থায় ফিরিয়ে আনছে!"
        : "টেনে প্রসারিত করলে দূরত্ব বাড়ে → বলের ভারসাম্য নষ্ট হয়ে প্রত্যাবর্তী বল তৈরি হয়!"
      : tab === "compress"
      ? released
        ? "চাপ সরানো হলো → প্রবল বিকর্ষণ বল পরমাণুগুলোকে দূরে ঠেলে আগের অবস্থায় ফিরিয়ে আনছে!"
        : "সংকুচিত করলে দূরত্ব কমে → প্রবল বিকর্ষণধর্মী আন্তঃপরমাণুক বল সৃষ্টি হয়!"
      : tab === "polymer"
      ? released
        ? "ছেড়ে দেওয়া হলো → পলিমার চেইনগুলো আবার আগের কুণ্ডলী পাকানো অবস্থায় ফিরে আসছে!"
        : "রিয়াদ রাবার টানায় ভেতরের কুণ্ডলী পাকানো পলিমার চেইন সোজা হয়ে প্রসারিত হচ্ছে!"
      : released
      ? "বল সরানো হলো → কাদামাটির কণাগুলো নতুন জায়গায় পুনর্বিন্যস্ত হয়ে যাওয়ায় আর ফিরল না!"
      : "কাদামাটিতে বল দেওয়ায় ভেতরের কণাগুলো পিছলে স্থায়ীভাবে পুনর্বিন্যস্ত হচ্ছে...";

  // Atom positions for stretch / compress
  const gap =
    tab === "stretch"
      ? 78 + tVal * 34
      : tab === "compress"
      ? 78 - tVal * 26
      : 78;
  const molXs = [115, 115 + gap, 115 + gap * 2, 115 + gap * 3];

  // Polymer chain wavy path (coiled -> straight when tVal=1)
  const polyAmp = 24 * (1 - tVal * 0.85);
  const polyLen = 210 + tVal * 150;
  const polyStep = polyLen / 6;
  let polyPath = `M 105 92`;
  for (let i = 0; i < 6; i++) {
    const x1 = 105 + (i + 0.5) * polyStep;
    const x2 = 105 + (i + 1) * polyStep;
    const yPeak = 92 + (i % 2 === 0 ? -polyAmp : polyAmp);
    polyPath += ` Q ${x1} ${yPeak} ${x2} 92`;
  }

  return (
    <div
      ref={containerRef}
      className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · স্থিতিস্থাপকতার আণবিক ও পারমাণবিক কারণ
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বস্তুর ভেতরের পরমাণু, পলিমার চেইন ও কাদামাটির কণা কীভাবে আচরণ করে?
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

      {/* 4 Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setTab("stretch")}
          className={cn(
            "rounded-lg border px-2.5 py-1 text-xs transition-colors",
            tab === "stretch"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ১. প্রসারণ (প্রত্যাবর্তী বল)
        </button>
        <button
          type="button"
          onClick={() => setTab("compress")}
          className={cn(
            "rounded-lg border px-2.5 py-1 text-xs transition-colors",
            tab === "compress"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ২. সংকোচন (বিকর্ষণ বল)
        </button>
        <button
          type="button"
          onClick={() => setTab("polymer")}
          className={cn(
            "rounded-lg border px-2.5 py-1 text-xs transition-colors",
            tab === "polymer"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ৩. রাবারের পলিমার চেইন
        </button>
        <button
          type="button"
          onClick={() => setTab("clay")}
          className={cn(
            "rounded-lg border px-2.5 py-1 text-xs transition-colors",
            tab === "clay"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ৪. কাদামাটি (স্থায়ী পুনর্বিন্যাস)
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div
          className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
            tab === "clay"
              ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
              : "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          }`}
        >
          {statusText}
        </div>

        <svg
          viewBox="0 0 560 175"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="স্থিতিস্থাপকতার আণবিক অ্যানিমেশন"
        >
          {(tab === "stretch" || tab === "compress") ? (
            <g>
              {/* Fixed left wall */}
              <rect x={44} y={44} width={16} height={92} rx={3} fill="currentColor" opacity={0.35} />
              <line x1={60} y1={90} x2={molXs[0] - 15} y2={90} stroke="currentColor" strokeOpacity={0.5} strokeWidth={3} />

              {/* Bonds & restoring/repulsion arrows */}
              {[0, 1, 2].map((i) => {
                const x1 = molXs[i] + 15;
                const x2 = molXs[i + 1] - 15;
                const seg = (x2 - x1) / 6;
                const d = `M ${x1} 90 L ${x1 + seg} 82 L ${x1 + seg * 2} 98 L ${x1 + seg * 3} 82 L ${x1 + seg * 4} 98 L ${x1 + seg * 5} 82 L ${x2} 90`;
                return (
                  <g key={i}>
                    <path
                      d={d}
                      fill="none"
                      stroke={tab === "stretch" ? "#0284c7" : "#d97706"}
                      strokeWidth={2.2}
                      strokeLinejoin="round"
                    />
                    {tVal > 0.08 ? (
                      tab === "stretch" ? (
                        // Inward restoring arrows
                        <g opacity={Math.min(1, tVal * 1.4)}>
                          <line x1={x1 - 2} y1={62} x2={x1 - 2 + tVal * 12} y2={62} stroke="#10b981" strokeWidth={2.2} />
                          <polygon points={`${x1 - 2 + tVal * 12 - 4},58 ${x1 - 2 + tVal * 12 - 4},66 ${x1 - 2 + tVal * 12 + 2},62`} fill="#10b981" />
                          <line x1={x2 + 2} y1={62} x2={x2 + 2 - tVal * 12} y2={62} stroke="#10b981" strokeWidth={2.2} />
                          <polygon points={`${x2 + 2 - tVal * 12 + 4},58 ${x2 + 2 - tVal * 12 + 4},66 ${x2 + 2 - tVal * 12 - 2},62`} fill="#10b981" />
                        </g>
                      ) : (
                        // Outward repulsion arrows when compressed
                        <g opacity={Math.min(1, tVal * 1.4)}>
                          <line x1={(x1 + x2) / 2 - 2} y1={62} x2={(x1 + x2) / 2 - 2 - tVal * 12} y2={62} stroke="#e11d48" strokeWidth={2.2} />
                          <polygon points={`${(x1 + x2) / 2 - 2 - tVal * 12 + 4},58 ${(x1 + x2) / 2 - 2 - tVal * 12 + 4},66 ${(x1 + x2) / 2 - 2 - tVal * 12 - 2},62`} fill="#e11d48" />
                          <line x1={(x1 + x2) / 2 + 2} y1={62} x2={(x1 + x2) / 2 + 2 + tVal * 12} y2={62} stroke="#e11d48" strokeWidth={2.2} />
                          <polygon points={`${(x1 + x2) / 2 + 2 + tVal * 12 - 4},58 ${(x1 + x2) / 2 + 2 + tVal * 12 - 4},66 ${(x1 + x2) / 2 + 2 + tVal * 12 + 2},62`} fill="#e11d48" />
                        </g>
                      )
                    ) : null}
                  </g>
                );
              })}

              {tVal > 0.08 ? (
                <text
                  x={(molXs[0] + molXs[3]) / 2}
                  y={44}
                  textAnchor="middle"
                  fontSize={9.5}
                  fontWeight="bold"
                  fill={tab === "stretch" ? "#10b981" : "#e11d48"}
                >
                  {tab === "stretch"
                    ? "প্রত্যাবর্তী বল (আগের অবস্থায় ফিরতে চায়)"
                    : "প্রবল বিকর্ষণ বল (দূরে ঠেলে দিতে চায়)"}
                </text>
              ) : null}

              {molXs.map((mx, idx) => (
                <g key={idx} transform={`translate(${mx}, 90)`}>
                  <circle r={15} fill="#2563eb" fillOpacity={0.22} stroke="#2563eb" strokeWidth={2.2} />
                  <text y={3.5} textAnchor="middle" fontSize={8.5} fontWeight="bold" fill="currentColor">
                    পরমাণু
                  </text>
                </g>
              ))}

              {!released ? (
                <g transform={`translate(${molXs[3] + 20}, 90)`}>
                  {tab === "stretch" ? (
                    <>
                      <line x1={0} y1={0} x2={34} y2={0} stroke="#e11d48" strokeWidth={3} />
                      <polygon points="31,-5 31,5 40,0" fill="#e11d48" />
                      <text x={18} y={-12} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
                        টান
                      </text>
                    </>
                  ) : (
                    <>
                      <line x1={38} y1={0} x2={4} y2={0} stroke="#e11d48" strokeWidth={3} />
                      <polygon points="7,-5 7,5 -2,0" fill="#e11d48" />
                      <text x={20} y={-12} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
                        চাপ
                      </text>
                    </>
                  )}
                </g>
              ) : null}
            </g>
          ) : tab === "polymer" ? (
            <g>
              <rect x={85} y={44} width={16} height={92} rx={3} fill="currentColor" opacity={0.35} />
              <path
                d={polyPath}
                fill="none"
                stroke="#7c3aed"
                strokeWidth={4}
                strokeLinecap="round"
              />
              <circle cx={105 + polyLen} cy={92} r={7} fill="#7c3aed" />
              <text x={280} y={46} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#7c3aed">
                {tVal > 0.4
                  ? "পলিমার চেইন সোজা হচ্ছে (ছাড়লেই আবার কুণ্ডলী পাকাবে!)"
                  : "স্বাভাবিক কুণ্ডলী পাকানো পলিমার চেইন (রাবার)"}
              </text>
              {!released ? (
                <g transform={`translate(${118 + polyLen}, 92)`}>
                  <line x1={0} y1={0} x2={34} y2={0} stroke="#e11d48" strokeWidth={3} />
                  <polygon points="31,-5 31,5 40,0" fill="#e11d48" />
                  <text x={18} y={-12} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
                    টান
                  </text>
                </g>
              ) : null}
            </g>
          ) : (
            <g>
              {/* Clay particles rearranging permanently */}
              <line x1={80} y1={142} x2={480} y2={142} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2} />
              {/* Top & bottom rows of clay particles */}
              {[0, 1, 2, 3].map((c) => {
                // Top row slides sideways and sinks down permanently
                const topX = 200 + c * 46 + tVal * 26;
                const topY = 78 + tVal * 20;
                const botX = 200 + c * 46 - tVal * 10;
                const botY = 122;
                return (
                  <g key={c}>
                    <circle cx={topX} cy={topY} r={14} fill="#d97706" fillOpacity={0.28} stroke="#d97706" strokeWidth={2} />
                    <circle cx={botX} cy={botY} r={14} fill="#b45309" fillOpacity={0.28} stroke="#b45309" strokeWidth={2} />
                  </g>
                );
              })}
              {!released ? (
                <g transform={`translate(280, ${38 + tVal * 18})`}>
                  <line x1={0} y1={-22} x2={0} y2={2} stroke="#e11d48" strokeWidth={3} />
                  <polygon points="-5,-1 5,-1 0,8" fill="#e11d48" />
                  <text x={18} y={-8} fontSize={9.5} fontWeight="bold" fill="#e11d48">
                    চাপ (F)
                  </text>
                </g>
              ) : null}
              <text x={280} y={162} textAnchor="middle" fontSize={9.2} fill="currentColor" opacity={0.8}>
                কাদামাটির কণাগুলো স্থায়ীভাবে নতুন জায়গায় পুনর্বিন্যস্ত হয়ে যাওয়ায় আর আগের আকারে ফিরছে না
              </text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
