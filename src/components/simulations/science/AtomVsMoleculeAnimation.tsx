"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type Mode = "atom" | "element-molecule" | "compound-molecule";

const MODE_META: Record<
  Mode,
  {
    tab: string;
    heading: string;
    typesCount: string;
    joinedText: string;
    exampleText: string;
    desc: string;
    accent: string;
  }
> = {
  atom: {
    tab: "১. পরমাণু (একা কণা)",
    heading: "পদার্থের ক্ষুদ্রতম একক কণা হলো পরমাণু",
    typesCount: "১টি একা পরমাণু",
    joinedText: "অন্য কিছুর সাথে যুক্ত নয়",
    exampleText: "সোনা, লোহা, অক্সিজেন পরমাণু",
    desc: "প্রতিটি পরমাণু আলাদা একক কণা। সোনা বা লোহার মতো মৌলের পরমাণু একা থাকতে পারলেও, অক্সিজেন বা হাইড্রোজেনের পরমাণু সাধারণত একা থাকে না — অন্যের সাথে জোড়া বাঁধতে চায়!",
    accent: "#3b82f6",
  },
  "element-molecule": {
    tab: "২. মৌলিক অণু (একই জোড়া)",
    heading: "একই ধরনের দুটি পরমাণু জোড়া লাগলে মৌলিক অণু হয়",
    typesCount: "একই ধরনের পরমাণু",
    joinedText: "পরস্পর জোড়া বেঁধে আছে",
    exampleText: "অক্সিজেন গ্যাস, হাইড্রোজেন গ্যাস",
    desc: "দুটি একই রঙের (একই ধরনের) পরমাণু একসাথে যুক্ত হয়ে তৈরি করেছে একটি অণু। এখানে আলাদা কোনো ধরনের পরমাণু নেই — তাই এটি মৌলিক পদার্থের অণু!",
    accent: "#06b6d4",
  },
  "compound-molecule": {
    tab: "৩. যৌগিক অণু (ভিন্ন জোড়া)",
    heading: "ভিন্ন ধরনের পরমাণু জোড়া লাগলে যৌগিক অণু হয়",
    typesCount: "২ ধরনের পরমাণু",
    joinedText: "ভিন্ন পরমাণু একসাথে যুক্ত",
    exampleText: "পানির একটি অণু",
    desc: "একটি লাল (অক্সিজেন) এবং দুটি সাদা (হাইড্রোজেন) — অর্থাৎ ভিন্ন ধরনের পরমাণু একসাথে জুড়ে তৈরি করেছে পানির একটি অণু! অণু স্বাধীনভাবে থাকতে পারে এবং পানির সব ধর্ম ধারণ করে।",
    accent: "#f43f5e",
  },
};

export function AtomVsMoleculeAnimation() {
  const [mode, setMode] = useState<Mode>("atom");
  const [isPlaying, setIsPlaying] = useState(true);
  const [time, setTime] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      lastRef.current = null;
      return;
    }

    const loop = (now: number) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      setTime((prev) => prev + dt);
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const meta = MODE_META[mode];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            স্বাভাবিক অ্যানিমেশন · পরমাণু ও অণুর পার্থক্য
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {meta.heading}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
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
          <button
            type="button"
            onClick={() => {
              setTime(0);
              setMode("atom");
              setIsPlaying(true);
            }}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mode tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border/70 px-4 py-2.5">
        {(Object.keys(MODE_META) as Mode[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setMode(k)}
            className={cn(
              "cursor-pointer rounded-lg border px-3 py-1.5 text-xs transition-colors",
              mode === k
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {MODE_META[k].tab}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 520 220"
            className="h-auto w-full"
            role="img"
            aria-label="পরমাণু, মৌলিক অণু এবং যৌগিক অণুর গঠনগত পার্থক্যের অ্যানিমেশন"
          >
            <defs>
              <radialGradient id="amBlue" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#bfdbfe" />
                <stop offset="55%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </radialGradient>
              <radialGradient id="amCyan" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#a5f3fc" />
                <stop offset="55%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#155e75" />
              </radialGradient>
              <radialGradient id="amRed" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fecaca" />
                <stop offset="55%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </radialGradient>
              <radialGradient id="amWhite" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#64748b" />
              </radialGradient>
            </defs>

            {mode === "atom" ? (
              <g>
                <text x="260" y="28" textAnchor="middle" fill="#bfdbfe" fontSize="12" fontWeight="700">
                  আলাদা আলাদা পরমাণু (প্রতিটি একটি একক কণা)
                </text>

                {[
                  { cx: 140, cy: 112 + Math.sin(time * 2.2) * 8, label: "একটি পরমাণু", fill: "url(#amBlue)" },
                  { cx: 260, cy: 112 + Math.cos(time * 2.5 + 1) * 9, label: "একটি পরমাণু", fill: "url(#amRed)" },
                  { cx: 380, cy: 112 + Math.sin(time * 2.0 + 2) * 8, label: "একটি পরমাণু", fill: "url(#amCyan)" },
                ].map((a, idx) => (
                  <g key={idx}>
                    <circle cx={a.cx} cy={a.cy} r="28" fill={a.fill} stroke="#f8fafc" strokeWidth="1.4" />
                    <text x={a.cx} y={a.cy + 4} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
                      পরমাণু
                    </text>
                  </g>
                ))}

                <text x="260" y="192" textAnchor="middle" fill="#93c5fd" fontSize="10.8" fontWeight="600">
                  পরমাণু হলো বিল্ডিংয়ের একটি ইটের মতো — এটিই পদার্থের ক্ষুদ্রতম একক কণা!
                </text>
              </g>
            ) : null}

            {mode === "element-molecule" ? (
              <g>
                <text x="260" y="28" textAnchor="middle" fill="#a5f3fc" fontSize="12" fontWeight="700">
                  একই ধরনের দুটি পরমাণু জোড়া বেঁধে তৈরি করেছে একটি অণু!
                </text>

                {[0, 1].map((idx) => {
                  const baseX = idx === 0 ? 165 : 355;
                  const baseY = idx === 0 ? 114 + Math.sin(time * 2) * 10 : 114 + Math.cos(time * 2.2) * 10;
                  const rot = (time * 22 + idx * 140) * (idx === 0 ? 1 : -1);
                  return (
                    <g key={idx} transform={`translate(${baseX}, ${baseY}) rotate(${rot})`}>
                      <line x1="-24" y1="0" x2="24" y2="0" stroke="#67e8f9" strokeWidth="6" strokeLinecap="round" />
                      <circle cx="-26" cy="0" r="22" fill="url(#amCyan)" stroke="#cffafe" strokeWidth="1.4" />
                      <circle cx="26" cy="0" r="22" fill="url(#amCyan)" stroke="#cffafe" strokeWidth="1.4" />
                    </g>
                  );
                })}

                <text x="165" y="176" textAnchor="middle" fill="#67e8f9" fontSize="10.2" fontWeight="700">
                  অক্সিজেনের একটি অণু
                </text>
                <text x="355" y="176" textAnchor="middle" fill="#67e8f9" fontSize="10.2" fontWeight="700">
                  অক্সিজেনের আরেকটি অণু
                </text>
                <text x="260" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontWeight="600">
                  সব পরমাণু একই রঙের (একই ধরনের) — তাই এটি মৌলিক পদার্থের অণু!
                </text>
              </g>
            ) : null}

            {mode === "compound-molecule" ? (
              <g>
                <text x="260" y="28" textAnchor="middle" fill="#fecdd3" fontSize="12" fontWeight="700">
                  ভিন্ন ধরনের পরমাণু জোড়া বেঁধে তৈরি করেছে পানির অণু!
                </text>

                {[0, 1].map((idx) => {
                  const baseX = idx === 0 ? 168 : 352;
                  const baseY = idx === 0 ? 116 + Math.sin(time * 2.1) * 10 : 116 + Math.cos(time * 2.3) * 10;
                  const rot = Math.sin(time * 1.4 + idx) * 18;
                  return (
                    <g key={idx} transform={`translate(${baseX}, ${baseY}) rotate(${rot})`}>
                      {/* Two bonds to two smaller white hydrogen atoms */}
                      <line x1="0" y1="0" x2="-26" y2="-22" stroke="#f8fafc" strokeWidth="5" strokeLinecap="round" />
                      <line x1="0" y1="0" x2="26" y2="-22" stroke="#f8fafc" strokeWidth="5" strokeLinecap="round" />
                      {/* Red oxygen atom */}
                      <circle cx="0" cy="4" r="24" fill="url(#amRed)" stroke="#fee2e2" strokeWidth="1.4" />
                      <text x="0" y="8" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="700">
                        অক্সিজেন
                      </text>
                      {/* Two white hydrogen atoms */}
                      <circle cx="-28" cy="-22" r="14" fill="url(#amWhite)" stroke="#f8fafc" strokeWidth="1.2" />
                      <circle cx="28" cy="-22" r="14" fill="url(#amWhite)" stroke="#f8fafc" strokeWidth="1.2" />
                    </g>
                  );
                })}

                <text x="260" y="182" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700">
                  ১টি লাল (অক্সিজেন) + ২টি সাদা (হাইড্রোজেন) = পানির একটি অণু!
                </text>
                <text x="260" y="204" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontWeight="600">
                  এখানে ভিন্ন ধরনের পরমাণু একসাথে যুক্ত — তাই এটি যৌগিক পদার্থের অণু!
                </text>
              </g>
            ) : null}
          </svg>
        </div>

        <div className="grid gap-2 text-center text-xs sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">পরমাণুর ধরন</div>
            <div className="font-semibold" style={{ color: meta.accent }}>
              {meta.typesCount}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">অবস্থা</div>
            <div className="font-semibold text-foreground">{meta.joinedText}</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">উদাহরণ</div>
            <div className="font-semibold text-foreground">{meta.exampleText}</div>
          </div>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/40 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {meta.desc}
        </p>
      </div>
    </div>
  );
}
