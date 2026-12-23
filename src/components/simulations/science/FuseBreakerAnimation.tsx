"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function FuseBreakerAnimation() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<"fuse" | "breaker">("fuse");
  const [overload, setOverload] = useState<boolean>(false);

  useGSAP(
    () => {
      const root = stageRef.current;
      if (!root) return;

      const dots = root.querySelectorAll<SVGGElement>(".fb-dot");
      if (!overload && dots.length > 0) {
        const sim = { t: 0 };
        gsap.to(sim, {
          t: 1,
          duration: 2.2,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const x = 66 + p * 338;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, 108)`);
            });
          },
        });
      }

      if (overload) {
        const badge = root.querySelector<SVGElement>(".fb-alert");
        if (badge) {
          gsap.fromTo(
            badge,
            { opacity: 0.35 },
            {
              opacity: 1,
              duration: 0.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }
          );
        }
      }
    },
    { scope: stageRef, dependencies: [device, overload], revertOnUpdate: true }
  );

  return (
    <div
      ref={stageRef}
      className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-500 sm:text-[11px]">
            ইন্টারঅ্যাক্টিভ অ্যানিমেশন · ফিউজ ও সার্কিট ব্রেকার
          </div>
          <div className="text-sm font-semibold text-foreground">
            {overload
              ? device === "fuse"
                ? "অতিরিক্ত প্রবাহ → ফিউজের তার গলে গিয়ে বর্তনী বিচ্ছিন্ন!"
                : "অতিরিক্ত প্রবাহ → সার্কিট ব্রেকার নিজে থেকেই ট্রিপ করেছে!"
              : "স্বাভাবিক প্রবাহ (৫ A): নিরাপদে বিদ্যুৎ চলছে"}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setDevice("fuse")}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition",
              device === "fuse"
                ? "border-accent bg-accent text-white"
                : "border-border bg-surface text-foreground hover:bg-surface-muted"
            )}
          >
            ফিউজ
          </button>
          <button
            type="button"
            onClick={() => setDevice("breaker")}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition",
              device === "breaker"
                ? "border-accent bg-accent text-white"
                : "border-border bg-surface text-foreground hover:bg-surface-muted"
            )}
          >
            সার্কিট ব্রেকার
          </button>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setOverload(false)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
            !overload
              ? "border-emerald-500 bg-emerald-600 text-white"
              : "border-border bg-surface text-foreground hover:bg-surface-muted"
          )}
        >
          স্বাভাবিক প্রবাহ (৫ A)
        </button>
        <button
          type="button"
          onClick={() => setOverload(true)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
            overload
              ? "border-rose-500 bg-rose-600 text-white"
              : "border-border bg-surface text-foreground hover:bg-surface-muted"
          )}
        >
          অতিরিক্ত প্রবাহ / শর্ট সার্কিট (২৫ A)
        </button>
      </div>

      <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-3">
        <svg
          viewBox="0 0 470 198"
          className="h-auto w-full"
          role="img"
          aria-label="ফিউজ ও সার্কিট ব্রেকার কীভাবে অতিরিক্ত প্রবাহে বর্তনী বিচ্ছিন্ন করে বাড়িঘর নিরাপদ রাখে"
        >
          {/* Main wire left & right */}
          <line x1="36" y1="108" x2="178" y2="108" stroke="#64748b" strokeWidth="4" />
          <line x1="292" y1="108" x2="434" y2="108" stroke="#64748b" strokeWidth="4" />

          {/* Moving current dots when normal */}
          {!overload &&
            [0, 1, 2, 3, 4].map((i) => (
              <g key={i} className="fb-dot">
                <circle r="5.5" fill="#38bdf8" />
                <text y="3" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">
                  +
                </text>
              </g>
            ))}

          {/* Source & Load tags */}
          <rect x="18" y="88" width="46" height="40" rx="8" fill="#1e293b" stroke="#fb7185" strokeWidth="2" />
          <text x="41" y="106" textAnchor="middle" fill="#fda4af" fontSize="9.2" fontWeight="700">লাইভ</text>
          <text x="41" y="119" textAnchor="middle" fill="#fecdd3" fontSize="8.2">২২০ V</text>

          <rect x="406" y="88" width="46" height="40" rx="8" fill="#1e293b" stroke={overload ? "#64748b" : "#34d399"} strokeWidth="2" />
          <text x="429" y="106" textAnchor="middle" fill={overload ? "#94a3b8" : "#6ee7b7"} fontSize="9.2" fontWeight="700">যন্ত্র</text>
          <text x="429" y="119" textAnchor="middle" fill={overload ? "#64748b" : "#a7f3d0"} fontSize="8">
            {overload ? "নিরাপদ!" : "চালু"}
          </text>

          {/* Device enclosure */}
          <rect
            x="178"
            y="68"
            width="114"
            height="80"
            rx="12"
            fill="#1e293b"
            stroke={overload ? "#fb7185" : "#34d399"}
            strokeWidth="2.6"
          />

          {/* Fuse visual */}
          {device === "fuse" && (
            <g>
              <text x="235" y="54" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="700">
                ফিউজ (সর্বোচ্চ সীমা ১০ A)
              </text>
              {!overload ? (
                <path
                  d="M 186 108 Q 210 96 235 108 Q 260 120 284 108"
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="3.2"
                />
              ) : (
                <g>
                  <path d="M 186 108 Q 204 98 214 114" fill="none" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
                  <path d="M 284 108 Q 266 118 256 102" fill="none" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" />
                  <circle cx="235" cy="108" r="10" fill="#ef4444" fillOpacity="0.35" className="fb-alert" />
                  <text x="235" y="135" textAnchor="middle" fill="#fca5a5" fontSize="9.6" fontWeight="800">
                    তার গলে বিচ্ছিন্ন!
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Circuit Breaker visual */}
          {device === "breaker" && (
            <g>
              <text x="235" y="54" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">
                সার্কিট ব্রেকার (MCB)
              </text>
              <circle cx="196" cy="108" r="5" fill="#cbd5e1" />
              <circle cx="274" cy="108" r="5" fill="#cbd5e1" />
              {!overload ? (
                <line x1="196" y1="108" x2="274" y2="108" stroke="#4ade80" strokeWidth="4.5" strokeLinecap="round" />
              ) : (
                <g>
                  <line x1="196" y1="108" x2="256" y2="78" stroke="#fb7185" strokeWidth="4.5" strokeLinecap="round" />
                  <text x="235" y="136" textAnchor="middle" fill="#fca5a5" fontSize="9.6" fontWeight="800" className="fb-alert">
                    সুইচ ট্রিপ করে অফ!
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Status bar */}
          <text
            x="235"
            y="176"
            textAnchor="middle"
            fill={overload ? "#fca5a5" : "#86efac"}
            fontSize="10.4"
            fontWeight="700"
          >
            {overload
              ? device === "fuse"
                ? "প্রবাহ ০ A → আগুন প্রতিরোধ ✓ (নতুন ফিউজ লাগাতে হবে)"
                : "প্রবাহ ০ A → আগুন প্রতিরোধ ✓ (সমস্যা মিটিয়ে পুনরায় অন করা যাবে)"
              : "নিরাপদ প্রবাহ (৫ A < ১০ A) → সব যন্ত্র স্বাভাবিকভাবে চলছে ✓"}
          </text>
        </svg>
      </div>
    </div>
  );
}
