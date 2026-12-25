"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface HIsotope {
  mass: number;
  name: string;
  symbol: string;
  neutrons: number;
  origin: string;
  stability: "stable" | "radioactive" | "synthetic";
  note: string;
}

const H_ISOTOPES: HIsotope[] = [
  {
    mass: 1,
    name: "প্রোটিয়াম",
    symbol: "¹H",
    neutrons: 0,
    origin: "প্রাকৃতিক (৯৯.৯৮%)",
    stability: "stable",
    note: "পৃথিবীর প্রায় সব হাইড্রোজেনই প্রোটিয়াম! এর নিউক্লিয়াসে কোনো নিউট্রন নেই — শুধু ১টি প্রোটন ও ১টি ইলেকট্রন।",
  },
  {
    mass: 2,
    name: "ডিউটেরিয়াম",
    symbol: "²H (D)",
    neutrons: 1,
    origin: "প্রাকৃতিক (০.০২%)",
    stability: "stable",
    note: "১টি প্রোটন + ১টি নিউট্রন। ডিউটেরিয়াম দিয়ে তৈরি পানিকে ভারী পানি (Heavy Water, D₂O) বলা হয় — যা পারমাণবিক চুল্লিতে ব্যবহৃত হয়!",
  },
  {
    mass: 3,
    name: "ট্রিটিয়াম",
    symbol: "³H (T)",
    neutrons: 2,
    origin: "প্রাকৃতিক (অতি সামান্য) ও কৃত্রিম",
    stability: "radioactive",
    note: "১টি প্রোটন + ২টি নিউট্রন। এটি তেজস্ক্রিয় আইসোটোপ (অর্ধায়ু প্রায় ১২.৩ বছর) — অন্ধকারে জ্বলা ঘড়ির ডায়াল ও গবেষণায় ব্যবহৃত হয়।",
  },
  {
    mass: 4,
    name: "হাইড্রোজেন-৪",
    symbol: "⁴H",
    neutrons: 3,
    origin: "কৃত্রিম (ল্যাবরেটরি)",
    stability: "synthetic",
    note: "১টি প্রোটন + ৩টি নিউট্রন। প্রকৃতিতে পাওয়া যায় না — ল্যাবরেটরিতে তৈরি করা হয় এবং এক মুহূর্তের ভগ্নাংশের মধ্যেই ভেঙে যায়!",
  },
  {
    mass: 5,
    name: "হাইড্রোজেন-৫",
    symbol: "⁵H",
    neutrons: 4,
    origin: "কৃত্রিম (ল্যাবরেটরি)",
    stability: "synthetic",
    note: "১টি প্রোটন + ৪টি নিউট্রন। অত্যন্ত অস্থায়ী ও ক্ষণস্থায়ী কৃত্রিম আইসোটোপ।",
  },
  {
    mass: 6,
    name: "হাইড্রোজেন-৬",
    symbol: "⁶H",
    neutrons: 5,
    origin: "কৃত্রিম (ল্যাবরেটরি)",
    stability: "synthetic",
    note: "১টি প্রোটন + ৫টি নিউট্রন। কেবল উচ্চ শক্তির নিউক্লীয় পরীক্ষায় অতি অল্প সময়ের জন্য তৈরি করা সম্ভব।",
  },
  {
    mass: 7,
    name: "হাইড্রোজেন-৭",
    symbol: "⁷H",
    neutrons: 6,
    origin: "কৃত্রিম (ল্যাবরেটরি)",
    stability: "synthetic",
    note: "১টি প্রোটন + ৬টি নিউট্রন। হাইড্রোজেনের সবচেয়ে ভারী জানা আইসোটোপ — এটি অত্যন্ত অস্থায়ী!",
  },
];

export function HydrogenSevenIsotopesAnimation() {
  const [idx, setIdx] = useState(0);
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
      setTime((p) => p + dt);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const iso = H_ISOTOPES[idx];
  const ex = 225 + Math.cos(time * 1.65) * 86;
  const ey = 108 + Math.sin(time * 1.65) * 68;

  const badgeStyle =
    iso.stability === "stable"
      ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
      : iso.stability === "radioactive"
        ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
        : "bg-rose-500/12 text-rose-700 dark:text-rose-300";

  const badgeText =
    iso.stability === "stable"
      ? "স্থায়ী"
      : iso.stability === "radioactive"
        ? "তেজস্ক্রিয়"
        : "কৃত্রিম ও অস্থায়ী";

  // Build nucleus dots: always 1 proton at center/offset + N neutrons around it
  const nucleons: Array<{ x: number; y: number; isP: boolean }> = [];
  if (iso.neutrons === 0) {
    nucleons.push({ x: 225, y: 108, isP: true });
  } else {
    nucleons.push({ x: 225, y: 108, isP: true });
    for (let i = 0; i < iso.neutrons; i++) {
      const a = (i / iso.neutrons) * Math.PI * 2 + 0.4;
      const r = iso.neutrons === 1 ? 18 : iso.neutrons <= 3 ? 20 : 23;
      nucleons.push({
        x: 225 + Math.cos(a) * r,
        y: 108 + Math.sin(a) * r,
        isP: false,
      });
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ অ্যানিমেশন · হাইড্রোজেনের ৭টি আইসোটোপ
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {iso.name} ({iso.symbol}) — প্রোটন ১টি স্থির, শুধু নিউট্রন বাড়ছে!
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span className={cn("rounded-lg px-2.5 py-1 text-[11px] font-semibold", badgeStyle)}>
            {badgeText}
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* 7 isotope selector buttons */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {H_ISOTOPES.map((item, i) => (
          <button
            key={item.mass}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors",
              idx === i
                ? "border-accent bg-accent/12 font-bold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {item.symbol}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 450 218"
            className="h-auto w-full"
            role="img"
            aria-label={`${iso.name} (${iso.symbol}): ১টি প্রোটন, ${toBanglaDigits(iso.neutrons)}টি নিউট্রন এবং ১টি ইলেকট্রন`}
          >
            <ellipse
              cx="225"
              cy="108"
              rx="86"
              ry="68"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              opacity="0.6"
            />

            {/* Unstable pulsing aura for radioactive/synthetic isotopes */}
            {iso.stability !== "stable" ? (
              <circle
                cx="225"
                cy="108"
                r={36 + Math.sin(time * 8) * 5}
                fill={iso.stability === "radioactive" ? "#f59e0b" : "#f43f5e"}
                fillOpacity="0.16"
              />
            ) : null}

            {/* Nucleus */}
            {nucleons.map((n, i) => (
              <g key={i}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="10.5"
                  fill={n.isP ? "#ef4444" : "#94a3b8"}
                  stroke={n.isP ? "#fecaca" : "#e2e8f0"}
                  strokeWidth="1.3"
                />
                <text
                  x={n.x}
                  y={n.y + 3.8}
                  textAnchor="middle"
                  fill={n.isP ? "#fff" : "#0f172a"}
                  fontSize="10"
                  fontWeight="800"
                >
                  {n.isP ? "+" : "0"}
                </text>
              </g>
            ))}

            {/* Single orbiting electron */}
            <circle cx={ex} cy={ey} r="7" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.3" />
            <text x={ex} y={ey + 3.2} textAnchor="middle" fill="#0c4a6e" fontSize="9.5" fontWeight="900">
              −
            </text>

            <text x="225" y="204" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">
              ভরসংখ্যা (A) = ১ প্রোটন + {toBanglaDigits(iso.neutrons)} নিউট্রন ={" "}
              {toBanglaDigits(iso.mass)}
            </text>
          </svg>
        </div>

        {/* Live Count Chips */}
        <div className="grid grid-cols-2 gap-2 text-center text-xs sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">প্রোটন (Z)</div>
            <div className="font-bold text-red-600 dark:text-red-400">১টি (স্থির)</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">নিউট্রন (n)</div>
            <div className="font-bold text-foreground">
              {toBanglaDigits(iso.neutrons)}টি
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">ভরসংখ্যা (A)</div>
            <div className="font-bold text-accent">{toBanglaDigits(iso.mass)}</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">উৎস</div>
            <div className="font-semibold text-foreground">{iso.origin}</div>
          </div>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/40 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {iso.note}
        </p>
      </div>
    </div>
  );
}
