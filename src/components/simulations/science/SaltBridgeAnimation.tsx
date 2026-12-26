"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function SaltBridgeAnimation() {
  const [withBridge, setWithBridge] = useState(true);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (withBridge) {
        gsap.to(".sb-tube", { opacity: 1, duration: 0.35 });
        gsap.fromTo(
          ".sb-e-wire",
          { x: -128, opacity: 1 },
          { x: 128, opacity: 1, duration: 1.05, repeat: -1, ease: "none" }
        );
        gsap.fromTo(
          ".sb-cl-drop",
          { y: -22, opacity: 0 },
          { y: 24, opacity: 1, duration: 1.35, repeat: -1, ease: "power1.inOut" }
        );
        gsap.fromTo(
          ".sb-k-drop",
          { y: -22, opacity: 0 },
          { y: 24, opacity: 1, duration: 1.35, delay: 0.3, repeat: -1, ease: "power1.inOut" }
        );
        gsap.to(".sb-bulb-glow", { opacity: 0.9, duration: 0.3 });
      } else {
        gsap.to(".sb-tube", { opacity: 0.14, duration: 0.35 });
        gsap.set(".sb-e-wire, .sb-cl-drop, .sb-k-drop", { opacity: 0 });
        gsap.to(".sb-bulb-glow", { opacity: 0, duration: 0.25 });
      }
    },
    { scope: stageRef, dependencies: [withBridge], revertOnUpdate: true }
  );

  return (
    <div ref={stageRef} className="my-6 rounded-2xl border border-border bg-surface p-4 shadow-xs sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-accent uppercase">
            ইন্টারেক্টিভ GSAP অ্যানিমেশন · লবণ সেতুর কাজ
          </div>
          <div className="text-sm font-bold text-foreground sm:text-base">
            লবণ সেতু থাকলে কী হয়, আর সরিয়ে নিলে কী হয়?
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-surface-muted p-1">
          <button
            type="button"
            onClick={() => setWithBridge(true)}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition",
              withBridge ? "bg-emerald-600 text-white shadow-xs" : "text-muted hover:text-foreground"
            )}
          >
            লবণ সেতুসহ (চালু ✓)
          </button>
          <button
            type="button"
            onClick={() => setWithBridge(false)}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition",
              !withBridge ? "bg-red-600 text-white shadow-xs" : "text-muted hover:text-foreground"
            )}
          >
            লবণ সেতু ছাড়া (বন্ধ!)
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl bg-slate-950 p-2 sm:p-3">
        <svg viewBox="0 0 470 222" className="w-full" role="img" aria-label="গ্যালভানিক কোষে লবণ সেতু থাকলে ও না থাকলে কী ঘটে">
          {/* Beakers */}
          <path d="M52 104 L52 180 Q52 188 60 188 L178 188 Q186 188 186 180 L186 104" fill="#0f172a" fillOpacity="0.6" stroke="#94a3b8" strokeWidth="2" />
          <path d="M284 104 L284 180 Q284 188 292 188 L410 188 Q418 188 418 180 L418 104" fill="#0f172a" fillOpacity="0.6" stroke="#94a3b8" strokeWidth="2" />

          {/* Solutions */}
          <rect x="55" y="122" width="128" height="63" rx="5" fill={withBridge ? "#64748b" : "#ef4444"} fillOpacity={withBridge ? 0.22 : 0.16} />
          <rect x="287" y="122" width="128" height="63" rx="5" fill={withBridge ? "#0284c7" : "#a855f7"} fillOpacity={withBridge ? 0.36 : 0.24} />

          {/* Electrodes */}
          <rect x="74" y="72" width="20" height="92" rx="3" fill="#94a3b8" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="84" y="64" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="700">Zn (−)</text>

          <rect x="376" y="72" width="20" height="92" rx="3" fill="#ea580c" stroke="#fca5a5" strokeWidth="1.6" />
          <text x="386" y="64" textAnchor="middle" fill="#fca5a5" fontSize="9.2" fontWeight="700">Cu (+)</text>

          {/* External wire + Bulb / Voltmeter */}
          <path d="M84 72 L84 28 L386 28 L386 72" fill="none" stroke="#fbbf24" strokeWidth="2.3" />
          <circle className="sb-bulb-glow" cx="235" cy="28" r="24" fill="#fde047" fillOpacity={0.28} />
          <circle cx="235" cy="28" r="16" fill="#0f172a" stroke={withBridge ? "#fde047" : "#64748b"} strokeWidth="2.2" />
          <text x="235" y="32" textAnchor="middle" fill={withBridge ? "#fef08a" : "#94a3b8"} fontSize="9.2" fontWeight="800">
            {withBridge ? "1.10V" : "0.00V"}
          </text>

          {/* Moving e- along wire */}
          <circle className="sb-e-wire" cx="235" cy="28" r="4.5" fill="#fde047" />
          <text x="235" y="10" textAnchor="middle" fill={withBridge ? "#fef08a" : "#fca5a5"} fontSize="8.8" fontWeight="700">
            {withBridge ? "ইলেকট্রন প্রবাহ চলছে → (Zn → Cu)" : "বর্তনী বিচ্ছিন্ন — ইলেকট্রন প্রবাহ বন্ধ!"}
          </text>

          {/* Salt bridge U-tube */}
          <g className="sb-tube">
            <path
              d="M158 148 L158 92 Q158 76 174 76 L296 76 Q312 76 312 92 L312 148"
              fill="none"
              stroke="#a855f7"
              strokeOpacity="0.48"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M158 148 L158 92 Q158 76 174 76 L296 76 Q312 76 312 92 L312 148"
              fill="none"
              stroke="#d8b4fe"
              strokeWidth="2"
              strokeDasharray={withBridge ? undefined : "5 5"}
            />
            <ellipse cx="158" cy="148" rx="7.5" ry="4" fill="#f8fafc" />
            <ellipse cx="312" cy="148" rx="7.5" ry="4" fill="#f8fafc" />
            <text x="235" y="71" textAnchor="middle" fill="#e9d5ff" fontSize="8.8" fontWeight="700">
              KCl লবণ সেতু (আগার-আগার জেল)
            </text>
          </g>

          {/* Dropping ions from salt bridge */}
          <g className="sb-cl-drop">
            <circle cx="158" cy="136" r="10.5" fill="#14532d" stroke="#84cc16" strokeWidth="1.5" />
            <text x="158" y="139.5" textAnchor="middle" fill="#d9f99d" fontSize="8.2" fontWeight="700">Cl⁻</text>
          </g>
          <g className="sb-k-drop">
            <circle cx="312" cy="136" r="10.5" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
            <text x="312" y="139.5" textAnchor="middle" fill="#dbeafe" fontSize="8.2" fontWeight="700">K⁺</text>
          </g>

          {/* Beaker charge status badges */}
          <rect x="64" y="162" width="110" height="20" rx="5" fill={withBridge ? "#064e3b" : "#7f1d1d"} fillOpacity="0.92" />
          <text x="119" y="175.5" textAnchor="middle" fill={withBridge ? "#a7f3d0" : "#fecaca"} fontSize="8.2" fontWeight="700">
            {withBridge ? "Cl⁻ → নিরপেক্ষ ✓" : "বাড়তি Zn²⁺ (+) জমে!"}
          </text>

          <rect x="296" y="162" width="110" height="20" rx="5" fill={withBridge ? "#064e3b" : "#7f1d1d"} fillOpacity="0.92" />
          <text x="351" y="175.5" textAnchor="middle" fill={withBridge ? "#a7f3d0" : "#fecaca"} fontSize="8.2" fontWeight="700">
            {withBridge ? "K⁺ → নিরপেক্ষ ✓" : "বাড়তি SO₄²⁻ (−) জমে!"}
          </text>

          {/* Bottom labels */}
          <text x="119" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="9.2" fontWeight="600">
            অ্যানোড অর্ধ-কোষ (ZnSO₄)
          </text>
          <text x="351" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="9.2" fontWeight="600">
            ক্যাথোড অর্ধ-কোষ (CuSO₄)
          </text>

          {!withBridge && (
            <text x="235" y="114" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="700">
              লবণ সেতু সরানো হয়েছে!
            </text>
          )}
        </svg>
      </div>

      <div className="mt-2.5 text-xs leading-relaxed text-muted">
        {withBridge
          ? "লবণ সেতু থাকায় অ্যানোড পাত্রে Cl⁻ ও ক্যাথোড পাত্রে K⁺ নেমে এসে বাড়তি চার্জ প্রশমিত করছে — ফলে ইলেকট্রন ও বিদ্যুৎ (≈ 1.10 V) অবিরাম চলছে!"
          : "লবণ সেতু সরিয়ে নেওয়ায় বাম পাত্রে বাড়তি Zn²⁺ (+) এবং ডান পাত্রে বাড়তি SO₄²⁻ (−) জমে গেছে! ফলে চার্জের ভারসাম্য নষ্ট হয়ে ইলেকট্রন চলাচল ও বিদ্যুৎ উৎপাদন মুহূর্তেই বন্ধ!"}
      </div>
    </div>
  );
}
