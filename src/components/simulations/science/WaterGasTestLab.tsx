"use client";

import { useState } from "react";
import { Flame, Sparkles, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

type TestMode = "h2" | "o2" | "hcl";

export function WaterGasTestLab() {
  const [mode, setMode] = useState<TestMode>("h2");

  return (
    <div className="my-6 rounded-2xl border border-border bg-surface p-4 shadow-xs sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-accent uppercase">
            ইন্টারেক্টিভ ল্যাব পরীক্ষা
          </div>
          <div className="text-base font-bold text-foreground sm:text-lg">
            উৎপন্ন গ্যাস দুটি কীভাবে শনাক্ত করবে? (আর HCl মেশালে কী হতো?)
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-surface-muted p-1">
          <button
            type="button"
            onClick={() => setMode("h2")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition",
              mode === "h2" ? "bg-sky-600 text-white" : "text-muted hover:text-foreground"
            )}
          >
            <Flame className="h-3.5 w-3.5" />
            ক্যাথোড (H₂ পরীক্ষা)
          </button>
          <button
            type="button"
            onClick={() => setMode("o2")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition",
              mode === "o2" ? "bg-rose-600 text-white" : "text-muted hover:text-foreground"
            )}
          >
            <Sparkles className="h-3.5 w-3.5" />
            অ্যানোড (O₂ পরীক্ষা)
          </button>
          <button
            type="button"
            onClick={() => setMode("hcl")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition",
              mode === "hcl" ? "bg-amber-600 text-white" : "text-muted hover:text-foreground"
            )}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            H₂SO₄-এর বদলে HCl?
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl bg-slate-950 p-3">
        <svg viewBox="0 0 460 156" className="w-full" role="img" aria-label="হাইড্রোজেন ও অক্সিজেন গ্যাস শনাক্তকরণ পরীক্ষা">
          {/* Test tube */}
          <path d="M56 140 L56 54 Q56 46 64 46 L108 46 Q116 46 116 54 L116 140" fill="#1e293b" fillOpacity="0.45" stroke="#94a3b8" strokeWidth="2" />
          <rect
            x="58"
            y="60"
            width="56"
            height="78"
            rx="4"
            fill={mode === "h2" ? "#38bdf8" : mode === "o2" ? "#fb7185" : "#84cc16"}
            fillOpacity={0.22}
          />
          <text x="86" y="128" textAnchor="middle" fill={mode === "h2" ? "#e0f2fe" : mode === "o2" ? "#ffe4e6" : "#d9f99d"} fontSize="11" fontWeight="700">
            {mode === "h2" ? "H₂ গ্যাস" : mode === "o2" ? "O₂ গ্যাস" : "Cl₂ গ্যাস!"}
          </text>

          {/* Splint / flame */}
          <line x1="86" y1="16" x2="86" y2="54" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
          {mode === "h2" && (
            <>
              <circle cx="86" cy="56" r="14" fill="#38bdf8" fillOpacity="0.4" />
              <circle cx="86" cy="56" r="7" fill="#fef08a" />
              <text x="86" y="88" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">“পপ!” শব্দ</text>
            </>
          )}
          {mode === "o2" && (
            <>
              <ellipse cx="86" cy="54" rx="10" ry="16" fill="#fb923c" fillOpacity="0.85" />
              <ellipse cx="86" cy="57" rx="5" ry="9" fill="#fef08a" />
              <text x="86" y="88" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="800">দপ করে জ্বলে!</text>
            </>
          )}
          {mode === "hcl" && (
            <>
              <rect x="76" y="42" width="20" height="22" rx="2" fill="#ef4444" />
              <text x="86" y="88" textAnchor="middle" fill="#bef264" fontSize="9.2" fontWeight="800">O₂ বেরোবে না!</text>
            </>
          )}

          {/* Result card */}
          <rect x="148" y="22" width="294" height="114" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.2" />
          <text x="295" y="46" textAnchor="middle" fill={mode === "h2" ? "#7dd3fc" : mode === "o2" ? "#fda4af" : "#bef264"} fontSize="11.5" fontWeight="700">
            {mode === "h2" && "ক্যাথোডে উৎপন্ন গ্যাস = হাইড্রোজেন (H₂)"}
            {mode === "o2" && "অ্যানোডে উৎপন্ন গ্যাস = অক্সিজেন (O₂)"}
            {mode === "hcl" && "কেন H₂SO₄ ব্যবহার করি, HCl নয়?"}
          </text>
          <text x="295" y="71" textAnchor="middle" fill="#f8fafc" fontSize="9.8">
            {mode === "h2" && "জ্বলন্ত কাঠি ধরলে “পপ!” (Pop) শব্দে নীল শিখায় জ্বলে"}
            {mode === "o2" && "সদ্য নেভানো (আগুনহীন) জ্বলন্ত কাঠি ধরলে আবার"}
            {mode === "hcl" && "HCl মেশালে দ্রবণে প্রচুর Cl⁻ আয়ন চলে আসে!"}
          </text>
          <text x="295" y="89" textAnchor="middle" fill="#f8fafc" fontSize="9.8">
            {mode === "h2" && "ওঠে এবং দেয়ালে সামান্য জলীয় বাষ্প (H₂O) জমে।"}
            {mode === "o2" && "উজ্জ্বলভাবে দপ করে জ্বলে ওঠে — কারণ O₂ দহনে সাহায্য করে!"}
            {mode === "hcl" && "ফলে ঘনমাত্রার প্রভাবে OH⁻-এর বদলে Cl⁻ জারিত হয়ে"}
          </text>
          <text x="295" y="114" textAnchor="middle" fill="#fde047" fontSize="9.8" fontWeight="700">
            {mode === "h2" && "2H₂ + O₂ → 2H₂O (পপ শব্দ = H₂ নিশ্চিত!)"}
            {mode === "o2" && "পুনরায় প্রজ্বলিত হওয়া = O₂ নিশ্চিত!"}
            {mode === "hcl" && "অ্যানোডে Cl₂↑ গ্যাস বেরিয়ে যেত (2Cl⁻ → Cl₂ + 2e⁻)!"}
          </text>
        </svg>
      </div>
    </div>
  );
}
