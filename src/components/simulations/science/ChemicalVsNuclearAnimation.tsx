"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function ChemicalVsNuclearAnimation() {
  const [mode, setMode] = useState<"chemical" | "nuclear">("chemical");
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (mode === "chemical") {
        gsap.to(".cvn-e-left", { attr: { cx: 146 }, duration: 1.0, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".cvn-e-right", { attr: { cx: 162 }, duration: 1.0, repeat: -1, yoyo: true, ease: "sine.inOut" });
      } else {
        gsap.fromTo(
          ".cvn-frag-l",
          { x: 0 },
          { x: -34, duration: 1.15, repeat: -1, yoyo: true, ease: "power2.out" }
        );
        gsap.fromTo(
          ".cvn-frag-r",
          { x: 0 },
          { x: 34, duration: 1.15, repeat: -1, yoyo: true, ease: "power2.out" }
        );
        gsap.fromTo(
          ".cvn-burst",
          { opacity: 0.25 },
          { opacity: 0.95, duration: 0.55, repeat: -1, yoyo: true, ease: "sine.inOut" }
        );
      }
    },
    { scope: stageRef, dependencies: [mode], revertOnUpdate: true }
  );

  return (
    <div ref={stageRef} className="my-6 rounded-2xl border border-border bg-surface p-4 shadow-xs sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-accent uppercase">
            ইন্টারেক্টিভ তুলনা · GSAP অ্যানিমেশন
          </div>
          <div className="text-sm font-bold text-foreground sm:text-base">
            রাসায়নিক বিক্রিয়া বনাম নিউক্লিয়ার বিক্রিয়া — ভেতরের আসল পার্থক্য!
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-surface-muted p-1">
          <button
            type="button"
            onClick={() => setMode("chemical")}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition",
              mode === "chemical" ? "bg-sky-600 text-white shadow-xs" : "text-muted hover:text-foreground"
            )}
          >
            রাসায়নিক বিক্রিয়া (ইলেকট্রন)
          </button>
          <button
            type="button"
            onClick={() => setMode("nuclear")}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition",
              mode === "nuclear" ? "bg-amber-600 text-white shadow-xs" : "text-muted hover:text-foreground"
            )}
          >
            নিউক্লিয়ার বিক্রিয়া (নিউক্লিয়াস!)
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl bg-slate-950 p-2 sm:p-3">
        <svg viewBox="0 0 460 164" className="w-full" role="img" aria-label="রাসায়নিক ও নিউক্লিয়ার বিক্রিয়ার তুলনামূলক অ্যানিমেশন">
          {mode === "chemical" ? (
            <g>
              {/* Atom 1 & Atom 2 orbits */}
              <circle cx="118" cy="82" r="42" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
              <circle cx="190" cy="82" r="42" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
              {/* Nuclei stay COMPLETELY intact */}
              <circle cx="118" cy="82" r="14" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
              <text x="118" y="85.5" textAnchor="middle" fill="#dbeafe" fontSize="9.5" fontWeight="700">H</text>
              <circle cx="190" cy="82" r="14" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
              <text x="190" y="85.5" textAnchor="middle" fill="#dbeafe" fontSize="9.5" fontWeight="700">H</text>
              {/* Outer electrons moving / sharing */}
              <circle className="cvn-e-left" cx="136" cy="68" r="5" fill="#fde047" />
              <circle className="cvn-e-right" cx="172" cy="96" r="5" fill="#fde047" />

              <rect x="256" y="24" width="188" height="114" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
              <text x="350" y="47" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">রাসায়নিক বিক্রিয়া</text>
              <text x="350" y="69" textAnchor="middle" fill="#e2e8f0" fontSize="9.2">• কেবল বাইরের ইলেকট্রন অদল-বদল</text>
              <text x="350" y="87" textAnchor="middle" fill="#e2e8f0" fontSize="9.2">• নিউক্লিয়াস একদম অক্ষত থাকে!</text>
              <text x="350" y="105" textAnchor="middle" fill="#e2e8f0" fontSize="9.2">• নতুন মৌল তৈরি হয় না</text>
              <text x="350" y="125" textAnchor="middle" fill="#fde047" fontSize="9.6" fontWeight="700">শক্তি: ~10² kJ/mol (কম)</text>
            </g>
          ) : (
            <g>
              {/* Energy burst ring */}
              <circle className="cvn-burst" cx="144" cy="82" r="50" fill="#f59e0b" fillOpacity="0.22" stroke="#fde047" strokeWidth="1.5" strokeDasharray="5 3" />
              {/* Splitting nucleus into Ba & Kr */}
              <g className="cvn-frag-l">
                <circle cx="132" cy="82" r="24" fill="#9a3412" stroke="#fb923c" strokeWidth="2.2" />
                <text x="132" y="85.5" textAnchor="middle" fill="#ffedd5" fontSize="9.5" fontWeight="800">¹⁴¹Ba</text>
              </g>
              <g className="cvn-frag-r">
                <circle cx="156" cy="82" r="20" fill="#7e22ce" stroke="#d8b4fe" strokeWidth="2.2" />
                <text x="156" y="85.5" textAnchor="middle" fill="#f3e8ff" fontSize="9.5" fontWeight="800">⁹²Kr</text>
              </g>
              <text x="144" y="148" textAnchor="middle" fill="#fde047" fontSize="8.8" fontWeight="700">নিউক্লিয়াসই ভেঙে নতুন মৌল!</text>

              <rect x="256" y="24" width="188" height="114" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
              <text x="350" y="47" textAnchor="middle" fill="#fdba74" fontSize="11" fontWeight="700">নিউক্লিয়ার বিক্রিয়া</text>
              <text x="350" y="69" textAnchor="middle" fill="#e2e8f0" fontSize="9.2">• প্রোটন-নিউট্রন (নিউক্লিয়াস) বদলায়</text>
              <text x="350" y="87" textAnchor="middle" fill="#e2e8f0" fontSize="9.2">• নতুন মৌল সৃষ্টি হয় (U → Ba, Kr)</text>
              <text x="350" y="105" textAnchor="middle" fill="#e2e8f0" fontSize="9.2">• ভরত্রুটি (Δm) → শক্তি (E = Δmc²)</text>
              <text x="350" y="125" textAnchor="middle" fill="#fde047" fontSize="9.4" fontWeight="700">শক্তি: ~10¹⁰ kJ/mol (কোটি গুণ!)</text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
