"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function TorricelliBarometerLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [atm, setAtm] = useState(1.0); // 0.5 .. 1.1 atm
  const [dropT, setDropT] = useState(0);

  const metrics = useMemo(() => {
    const heightCm = +(76 * atm).toFixed(1);
    const pressureKpa = +(101.3 * atm).toFixed(1);
    // Tube top at y=22, dish mercury surface at y=156 (total tube height above dish = 134px representing 100cm)
    const maxColPx = 134;
    const mercuryColPx = (heightCm / 100) * maxColPx;
    // Animate from full (100cm = 134px) dropping down to target height
    const currentColPx = maxColPx - dropT * (maxColPx - mercuryColPx);
    const mercuryTopY = 156 - currentColPx;

    let locationLabel = "সমুদ্রপৃষ্ঠ (স্বাভাবিক চাপ)";
    if (atm < 0.85) locationLabel = "উঁচু পাহাড়ের চূড়া (বাতাসের চাপ কম)";
    else if (atm > 1.02) locationLabel = "গভীর খনি / উচ্চ চাপ";

    return { heightCm, pressureKpa, mercuryTopY, locationLabel };
  }, [atm, dropT]);

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setDropT(0);
      const tl = gsap.timeline();
      tl.to(proxy, {
        t: 1,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => setDropT(proxy.t),
      });
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [atm], revertOnUpdate: true }
  );

  function replay() {
    tlRef.current?.restart();
  }

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · টরিসেলির ব্যারোমিটার পরীক্ষা
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বাতাসের চাপ (P) বদলালে নলের ভেতর পারদস্তম্ভের উচ্চতা (h) কীভাবে বদলায়?
          </h4>
        </div>
        <button
          type="button"
          onClick={replay}
          aria-label="আবার দেখান"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="atm-slider" className="font-semibold text-foreground">
              বাইরের বায়ুমণ্ডলীয় চাপ (P):
            </label>
            <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono font-bold text-accent">
              {toBanglaDigits(atm.toFixed(2))} atm ({toBanglaDigits(metrics.pressureKpa)} kPa)
            </span>
          </div>
          <input
            id="atm-slider"
            type="range"
            min={0.5}
            max={1.1}
            step={0.05}
            value={atm}
            onChange={(e) => setAtm(Number(e.target.value))}
            className="w-full accent-accent"
          />
          <div className="flex justify-between text-[10.5px] text-muted">
            <span>উঁচু পাহাড় (০.৫০ atm)</span>
            <span>সমুদ্রপৃষ্ঠ (১.০০ atm)</span>
            <span>উচ্চ চাপ (১.১০ atm)</span>
          </div>
        </div>

        <svg
          viewBox="0 0 560 210"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="টরিসেলির পারদ ব্যারোমিটার অ্যানিমেশন"
        >
          {/* Mercury dish */}
          <rect x={150} y={156} width={260} height={34} fill="#64748b" fillOpacity={0.35} />
          <path
            d="M 150 142 L 150 190 L 410 190 L 410 142"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.5}
            strokeWidth={2}
          />
          <line x1={150} y1={156} x2={410} y2={156} stroke="#475569" strokeWidth={1.8} />

          {/* Atmospheric pressure arrows pushing down on dish */}
          {[185, 220, 340, 375].map((ax) => (
            <g key={ax}>
              <line x1={ax} y1={110} x2={ax} y2={147} stroke="#0284c7" strokeWidth={2.4} />
              <polygon points={`${ax - 4},144 ${ax + 4},144 ${ax},153`} fill="#0284c7" />
            </g>
          ))}
          <text x={188} y={102} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
            বাতাসের চাপ
          </text>
          <text x={372} y={102} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
            বাতাসের চাপ
          </text>

          {/* Inverted 100cm glass tube */}
          <rect
            x={262}
            y={22}
            width={36}
            height={148}
            rx={6}
            fill="#ffffff"
            fillOpacity={0.18}
            stroke="currentColor"
            strokeOpacity={0.55}
            strokeWidth={2}
          />

          {/* Mercury inside tube */}
          <rect
            x={264}
            y={metrics.mercuryTopY}
            width={32}
            height={170 - metrics.mercuryTopY}
            fill="#64748b"
            fillOpacity={0.75}
          />

          {/* Torricelli's Vacuum label */}
          {metrics.mercuryTopY > 36 ? (
            <g>
              <line x1={298} y1={34} x2={346} y2={34} stroke="currentColor" strokeOpacity={0.45} strokeDasharray="3 2" />
              <text x={352} y={37} fontSize={9.5} fontWeight="bold" fill="currentColor">
                টরিসেলির শূন্যস্থান (Vacuum)
              </text>
            </g>
          ) : null}

          {/* Height indicator h */}
          <line x1={244} y1={metrics.mercuryTopY} x2={244} y2={156} stroke="#e11d48" strokeWidth={1.8} />
          <line x1={239} y1={metrics.mercuryTopY} x2={249} y2={metrics.mercuryTopY} stroke="#e11d48" strokeWidth={1.8} />
          <line x1={239} y1={156} x2={249} y2={156} stroke="#e11d48" strokeWidth={1.8} />
          <text x={234} y={(metrics.mercuryTopY + 156) / 2 + 3} textAnchor="end" fontSize={10} fontWeight="bold" fill="#e11d48">
            h = {toBanglaDigits(metrics.heightCm)} cm
          </text>

          <text x={280} y={204} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="currentColor" opacity={0.85}>
            {metrics.locationLabel}
          </text>
        </svg>

        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
          <span className="font-semibold text-foreground">বায়ুচাপের সমতা: </span>
          <span className="font-mono text-accent">
            বাতাসের চাপ ({toBanglaDigits(metrics.pressureKpa)} kPa) = {toBanglaDigits(metrics.heightCm)} cm পারদস্তম্ভের চাপ (hρg)
          </span>
        </div>
      </div>
    </div>
  );
}
