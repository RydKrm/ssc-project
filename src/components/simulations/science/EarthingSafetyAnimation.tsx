"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type EarthMode = "normal" | "fault_no_earth" | "fault_with_earth";

export function EarthingSafetyAnimation() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<EarthMode>("fault_with_earth");

  useGSAP(
    () => {
      const root = stageRef.current;
      if (!root) return;

      if (mode === "fault_no_earth") {
        const dots = root.querySelectorAll<SVGGElement>(".es-shock-dot");
        const sim = { t: 0 };
        gsap.to(sim, {
          t: 1,
          duration: 1.5,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              let x = 230;
              let y = 104;
              if (p < 0.4) {
                x = 230 + (p / 0.4) * 90; // through arm to person
                y = 104;
              } else {
                x = 320;
                y = 104 + ((p - 0.4) / 0.6) * 68; // down body to ground
              }
              g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
            });
          },
        });
      } else if (mode === "fault_with_earth") {
        const dots = root.querySelectorAll<SVGGElement>(".es-earth-dot");
        const sim = { t: 0 };
        gsap.to(sim, {
          t: 1,
          duration: 1.4,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const x = 154;
              const y = 136 + p * 44;
              g.setAttribute("transform", `translate(${x}, ${y.toFixed(1)})`);
            });
          },
        });
      }
    },
    { scope: stageRef, dependencies: [mode], revertOnUpdate: true }
  );

  return (
    <div
      ref={stageRef}
      className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="mb-3">
        <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-500 sm:text-[11px]">
          ইন্টারঅ্যাক্টিভ অ্যানিমেশন · গ্রাউন্ড / আর্থিং সুরক্ষা
        </div>
        <div className="text-sm font-semibold text-foreground">
          {mode === "normal" && "স্বাভাবিক অবস্থা: ধাতব বডিতে কোনো বিদ্যুৎ নেই (০ V)"}
          {mode === "fault_no_earth" &&
            "বিপদ! আর্থিং না থাকায় বিদ্যুৎ মানুষের শরীর বেয়ে মাটিতে যাচ্ছে → বৈদ্যুতিক শক!"}
          {mode === "fault_with_earth" &&
            "নিরাপদ! আর্থিং তার দিয়ে বিদ্যুৎ সরাসরি মাটিতে চলে যাচ্ছে — মানুষ সম্পূর্ণ সুরক্ষিত ✓"}
        </div>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode("normal")}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
            mode === "normal"
              ? "border-sky-500 bg-sky-600 text-white"
              : "border-border bg-surface text-foreground hover:bg-surface-muted"
          )}
        >
          স্বাভাবিক অবস্থা
        </button>
        <button
          type="button"
          onClick={() => setMode("fault_no_earth")}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
            mode === "fault_no_earth"
              ? "border-rose-500 bg-rose-600 text-white"
              : "border-border bg-surface text-foreground hover:bg-surface-muted"
          )}
        >
          ত্রুটি + আর্থিং নেই (বিপদ!)
        </button>
        <button
          type="button"
          onClick={() => setMode("fault_with_earth")}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
            mode === "fault_with_earth"
              ? "border-emerald-500 bg-emerald-600 text-white"
              : "border-border bg-surface text-foreground hover:bg-surface-muted"
          )}
        >
          ত্রুটি + আর্থিং আছে (নিরাপদ ✓)
        </button>
      </div>

      <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-3">
        <svg
          viewBox="0 0 470 210"
          className="h-auto w-full"
          role="img"
          aria-label="আর্থিং তার কীভাবে ত্রুটিপূর্ণ ধাতব যন্ত্র থেকে অতিরিক্ত বিদ্যুৎ মাটিতে পাঠিয়ে মানুষকে শক থেকে বাঁচায়"
        >
          {/* Ground line */}
          <line x1="20" y1="176" x2="450" y2="176" stroke="#64748b" strokeWidth="3" />

          {/* Live wire from left */}
          <line x1="28" y1="84" x2="112" y2="84" stroke="#ef4444" strokeWidth="3.5" />
          <text x="58" y="74" textAnchor="middle" fill="#fca5a5" fontSize="9.2" fontWeight="700">লাইভ</text>

          {/* Appliance metal casing */}
          <rect
            x="112"
            y="54"
            width="120"
            height="84"
            rx="10"
            fill={mode === "fault_no_earth" ? "#7f1d1d" : "#1e293b"}
            stroke={mode === "fault_no_earth" ? "#ef4444" : mode === "fault_with_earth" ? "#4ade80" : "#94a3b8"}
            strokeWidth="3"
          />
          <text x="172" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
            ফ্রিজ / ওয়াশিং মেশিন
          </text>
          <text x="172" y="110" textAnchor="middle" fill={mode === "fault_no_earth" ? "#fca5a5" : "#94a3b8"} fontSize="9.4" fontWeight="700">
            {mode === "normal"
              ? "ধাতব বডি: ০ V"
              : mode === "fault_no_earth"
                ? "বডিতে ২২০ V লিক!"
                : "বডিতে ত্রুটি → আর্থিং"}
          </text>

          {/* Earth wire (only visible in fault_with_earth or normal) */}
          {mode !== "fault_no_earth" && (
            <g>
              <line x1="154" y1="138" x2="154" y2="180" stroke="#4ade80" strokeWidth="4" strokeDasharray={mode === "normal" ? "5 4" : undefined} />
              <line x1="134" y1="184" x2="174" y2="184" stroke="#4ade80" strokeWidth="2.5" />
              <line x1="142" y1="191" x2="166" y2="191" stroke="#4ade80" strokeWidth="2" />
              <line x1="148" y1="198" x2="160" y2="198" stroke="#4ade80" strokeWidth="1.6" />
              <text x="206" y="194" fill="#86efac" fontSize="9.4" fontWeight="700">আর্থিং তার</text>
            </g>
          )}

          {/* Person touching the metal casing */}
          <circle cx="320" cy="70" r="14" fill="#475569" stroke={mode === "fault_no_earth" ? "#fb7185" : "#94a3b8"} strokeWidth="2" />
          <line x1="320" y1="84" x2="320" y2="134" stroke={mode === "fault_no_earth" ? "#fb7185" : "#94a3b8"} strokeWidth="4.2" strokeLinecap="round" />
          <line x1="320" y1="104" x2="232" y2="104" stroke={mode === "fault_no_earth" ? "#fb7185" : "#94a3b8"} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="320" y1="104" x2="352" y2="122" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="320" y1="134" x2="300" y2="175" stroke={mode === "fault_no_earth" ? "#fb7185" : "#94a3b8"} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="320" y1="134" x2="340" y2="175" stroke={mode === "fault_no_earth" ? "#fb7185" : "#94a3b8"} strokeWidth="3.5" strokeLinecap="round" />
          <text
            x="394"
            y="108"
            textAnchor="middle"
            fill={mode === "fault_no_earth" ? "#fca5a5" : "#86efac"}
            fontSize="10.2"
            fontWeight="800"
          >
            {mode === "fault_no_earth" ? "বৈদ্যুতিক শক!" : "নিরাপদ ✓"}
          </text>

          {/* Animated dots: shock through person OR safe into earth */}
          {mode === "fault_no_earth" &&
            [0, 1, 2].map((i) => (
              <g key={i} className="es-shock-dot">
                <circle r="5.5" fill="#fde047" />
              </g>
            ))}

          {mode === "fault_with_earth" &&
            [0, 1, 2].map((i) => (
              <g key={i} className="es-earth-dot">
                <circle r="5.5" fill="#4ade80" />
              </g>
            ))}
        </svg>
      </div>
    </div>
  );
}
