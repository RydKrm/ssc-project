"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function CorrectWiringAnimation() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [correct, setCorrect] = useState<boolean>(true);
  const [switchOn, setSwitchOn] = useState<boolean>(false);

  useGSAP(
    () => {
      const root = stageRef.current;
      if (!root) return;

      if (!switchOn && !correct) {
        const warn = root.querySelector<SVGElement>(".cw-danger");
        if (warn) {
          gsap.fromTo(
            warn,
            { opacity: 0.25 },
            { opacity: 1, duration: 0.55, repeat: -1, yoyo: true, ease: "sine.inOut" }
          );
        }
      }
    },
    { scope: stageRef, dependencies: [correct, switchOn], revertOnUpdate: true }
  );

  // When switch is OFF: correct => lamp is 0V (SAFE). wrong => lamp still 220V (DANGER!).
  const lampIsLive = switchOn || !correct;

  return (
    <div
      ref={stageRef}
      className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wide text-sky-500 sm:text-[11px]">
            ইন্টারঅ্যাক্টিভ অ্যানিমেশন · সঠিক সংযোগ (লাইভ ও নিউট্রাল তার)
          </div>
          <div className="text-sm font-semibold text-foreground">
            {switchOn
              ? "সুইচ অন: বাল্ব জ্বলছে (সঠিক ও ভুল উভয় ক্ষেত্রেই)"
              : correct
                ? "সুইচ অফ: বাল্বে ০ V — স্পর্শ করা সম্পূর্ণ নিরাপদ ✓"
                : "সুইচ অফ হলেও বাল্বে ২২০ V রয়ে গেছে — মারাত্মক শকের ঝুঁকি!"}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSwitchOn((v) => !v)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
            switchOn
              ? "border-amber-500 bg-amber-500 text-slate-950"
              : "border-border bg-surface-muted text-foreground hover:bg-surface"
          )}
        >
          সুইচ: {switchOn ? "অন (ON)" : "অফ (OFF)"}
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCorrect(true)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
            correct
              ? "border-emerald-500 bg-emerald-600 text-white"
              : "border-border bg-surface text-foreground hover:bg-surface-muted"
          )}
        >
          সঠিক সংযোগ (সুইচ লাইভ তারে)
        </button>
        <button
          type="button"
          onClick={() => setCorrect(false)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
            !correct
              ? "border-rose-500 bg-rose-600 text-white"
              : "border-border bg-surface text-foreground hover:bg-surface-muted"
          )}
        >
          ভুল সংযোগ (সুইচ নিউট্রাল তারে)
        </button>
      </div>

      <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-3">
        <svg
          viewBox="0 0 470 202"
          className="h-auto w-full"
          role="img"
          aria-label="সুইচ লাইভ তারে লাগালে কেন নিরাপদ এবং নিউট্রাল তারে লাগালে সুইচ বন্ধ থাকলেও কেন শকের ঝুঁকি থাকে"
        >
          {/* Live (Top red wire) */}
          <line
            x1="46"
            y1="66"
            x2={correct ? 176 : 362}
            y2="66"
            stroke="#ef4444"
            strokeWidth="4.2"
          />
          {correct && (
            <line
              x1="234"
              y1="66"
              x2="362"
              y2="66"
              stroke={switchOn ? "#ef4444" : "#475569"}
              strokeWidth="4.2"
            />
          )}

          {/* Neutral (Bottom blue wire) */}
          <line
            x1="46"
            y1="142"
            x2={!correct ? 176 : 362}
            y2="142"
            stroke="#38bdf8"
            strokeWidth="4.2"
          />
          {!correct && (
            <line
              x1="234"
              y1="142"
              x2="362"
              y2="142"
              stroke={switchOn ? "#38bdf8" : "#475569"}
              strokeWidth="4.2"
            />
          )}

          {/* Source labels */}
          <text x="46" y="52" fill="#fca5a5" fontSize="9.8" fontWeight="700">
            লাইভ তার (২২০ V)
          </text>
          <text x="46" y="164" fill="#7dd3fc" fontSize="9.8" fontWeight="700">
            নিউট্রাল তার (০ V)
          </text>

          {/* Switch placed on Live (correct) or Neutral (wrong) */}
          {(() => {
            const sy = correct ? 66 : 142;
            return (
              <g>
                <circle cx="176" cy={sy} r="4.5" fill="#e2e8f0" />
                <circle cx="234" cy={sy} r="4.5" fill="#e2e8f0" />
                {switchOn ? (
                  <line x1="176" y1={sy} x2="234" y2={sy} stroke="#4ade80" strokeWidth="4" strokeLinecap="round" />
                ) : (
                  <line x1="176" y1={sy} x2="224" y2={sy - 20} stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
                )}
                <text
                  x="205"
                  y={correct ? 38 : 172}
                  textAnchor="middle"
                  fill="#fde68a"
                  fontSize="9.6"
                  fontWeight="700"
                >
                  সুইচ ({switchOn ? "অন" : "অফ"})
                </text>
              </g>
            );
          })()}

          {/* Right loop & Bulb */}
          <line x1="362" y1="66" x2="362" y2="142" stroke={lampIsLive ? "#ef4444" : "#64748b"} strokeWidth="3.5" />
          <circle
            cx="362"
            cy="104"
            r="28"
            fill={switchOn ? "#fef08a" : lampIsLive ? "#7f1d1d" : "#1e293b"}
            fillOpacity={switchOn ? "0.4" : "1"}
            stroke={switchOn ? "#fde047" : lampIsLive ? "#ef4444" : "#34d399"}
            strokeWidth="3"
          />
          <text x="362" y="108" textAnchor="middle" fill={switchOn ? "#fef08a" : lampIsLive ? "#fecdd3" : "#a7f3d0"} fontSize="11" fontWeight="800">
            বাল্ব
          </text>

          {/* Voltage status callout next to bulb */}
          <text
            x="426"
            y="98"
            textAnchor="middle"
            fill={lampIsLive ? "#fca5a5" : "#6ee7b7"}
            fontSize="10.2"
            fontWeight="800"
            className={!switchOn && !correct ? "cw-danger" : undefined}
          >
            {lampIsLive ? "২২০ V!" : "০ V ✓"}
          </text>
          <text
            x="426"
            y="114"
            textAnchor="middle"
            fill={lampIsLive ? "#fda4af" : "#86efac"}
            fontSize="8.8"
            fontWeight="700"
          >
            {switchOn ? "চালু" : lampIsLive ? "শকের ঝুঁকি!" : "নিরাপদ"}
          </text>

          {/* Bottom note */}
          <text
            x="235"
            y="188"
            textAnchor="middle"
            fill={correct ? "#86efac" : "#fca5a5"}
            fontSize="9.8"
            fontWeight="700"
          >
            {correct
              ? "সুইচ অফ করলেই লাইভ ২২০ V বিচ্ছিন্ন ⇒ বাল্ব বদলানো সম্পূর্ণ নিরাপদ ✓"
              : "ভুল সংযোগ! সুইচ অফ থাকলেও লাইভ তারের ২২০ V সরাসরি বাল্বে যুক্ত থাকে!"}
          </text>
        </svg>
      </div>
    </div>
  );
}
