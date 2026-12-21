"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type HighlightKey = "all" | "incident" | "point" | "normal" | "reflected" | "angles";

const HIGHLIGHT_NOTES: Record<HighlightKey, string> = {
  all: "স্লাইডার ঘুরিয়ে দেখো: যেকোনো কোণেই আপতন কোণ (i) এবং প্রতিফলন কোণ (r) সর্বদা সমান থাকে!",
  incident: "আপতিত রশ্মি (AO): উৎস থেকে যে আলোকরশ্মিটি এসে আয়নার ওপর পড়ে।",
  point: "আপতন বিন্দু (O): আয়নার ঠিক যে বিন্দুতে আপতিত রশ্মিটি এসে আঘাত করে।",
  normal: "অভিলম্ব (ON): আপতন বিন্দু O-তে আয়নার সাথে ঠিক ৯০° কোণে আঁকা কল্পিত সোজা রেখা।",
  reflected: "প্রতিফলিত রশ্মি (OB): O বিন্দুতে ধাক্কা খেয়ে দিক বদলে ফিরে যাওয়া আলোকরশ্মি।",
  angles: "আপতন কোণ (i) = ∠AON এবং প্রতিফলন কোণ (r) = ∠BON — দুটোই অভিলম্বের সাথে মাপা হয় এবং সবসময় সমান!",
};

export function LawsOfReflectionLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const photonRef = useRef<SVGCircleElement>(null);

  const [angleDeg, setAngleDeg] = useState<number>(40);
  const [highlight, setHighlight] = useState<HighlightKey>("all");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const cx = 235;
  const cy = 166;
  const rayLen = 132;
  const rad = (angleDeg * Math.PI) / 180;

  // Incident point A (top-left of normal) & Reflected point B (top-right of normal)
  const ax = cx - rayLen * Math.sin(rad);
  const ay = cy - rayLen * Math.cos(rad);
  const bx = cx + rayLen * Math.sin(rad);
  const by = cy - rayLen * Math.cos(rad);

  // Angle arc paths (radius 44 around (cx, cy))
  const arcR = 44;
  const incArcX = cx - arcR * Math.sin(rad);
  const incArcY = cy - arcR * Math.cos(rad);
  const refArcX = cx + arcR * Math.sin(rad);
  const refArcY = cy - arcR * Math.cos(rad);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const p = (sim.t * 0.45) % 1;
        if (photonRef.current) {
          if (p < 0.5) {
            const q = p / 0.5;
            photonRef.current.setAttribute("cx", (ax + (cx - ax) * q).toFixed(1));
            photonRef.current.setAttribute("cy", (ay + (cy - ay) * q).toFixed(1));
            photonRef.current.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            photonRef.current.setAttribute("cx", (cx + (bx - cx) * q).toFixed(1));
            photonRef.current.setAttribute("cy", (cy + (by - cy) * q).toFixed(1));
            photonRef.current.setAttribute("fill", "#38bdf8");
          }
        }
      };

      render();

      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, {
        t: 5,
        duration: 5,
        ease: "none",
        onUpdate: render,
      });

      tl.timeScale(speed);
      if (!isPlaying) {
        tl.pause();
      }
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [angleDeg, ax, ay, bx, by], revertOnUpdate: true }
  );

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (tlRef.current) {
      tlRef.current.timeScale(nextSpeed);
    }
  };

  const handlePlayToggle = () => {
    if (!tlRef.current) return;
    if (isPlaying) {
      tlRef.current.pause();
      setIsPlaying(false);
    } else {
      tlRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    if (!tlRef.current) return;
    tlRef.current.restart();
    tlRef.current.timeScale(speed);
    setIsPlaying(true);
  };

  const dimOthers = (key: HighlightKey) =>
    highlight === "all" || highlight === key ? 1 : 0.25;

  return (
    <div
      ref={containerRef}
      className="my-6 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:my-8 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            GSAP অ্যানিমেশন · আলোর প্রতিফলনের সূত্র ও রাশিসমূহ
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            প্রতিফলনের ৫টি উপাদান ও ∠i = ∠r সূত্রের লাইভ ল্যাব
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[0, 30, 45, 60].map((deg) => (
            <button
              key={deg}
              type="button"
              onClick={() => setAngleDeg(deg)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                angleDeg === deg
                  ? "bg-sky-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {toBanglaDigits(deg)}°
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Component Highlight Buttons */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {(
          [
            { key: "all", label: "সবগুলো দেখাও" },
            { key: "incident", label: "আপতিত রশ্মি (AO)" },
            { key: "point", label: "আপতন বিন্দু (O)" },
            { key: "normal", label: "অভিলম্ব (ON)" },
            { key: "reflected", label: "প্রতিফলিত রশ্মি (OB)" },
            { key: "angles", label: "আপতন ও প্রতিফলন কোণ" },
          ] as Array<{ key: HighlightKey; label: string }>
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setHighlight(item.key)}
            className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
              highlight === item.key
                ? "border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="mb-3 rounded-xl bg-sky-50 px-4 py-2 text-xs font-semibold text-sky-950 dark:bg-sky-950/40 dark:text-sky-200">
        {HIGHLIGHT_NOTES[highlight]}
      </p>

      {/* SVG Protractor + Mirror Diagram */}
      <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
        <svg
          viewBox="0 0 470 218"
          className="w-full max-w-2xl"
          role="img"
          aria-label="আলোর প্রতিফলনের রাশিসমূহ ও আপতন কোণ সমান প্রতিফলন কোণ প্রদর্শনের চাঁদা চিত্র"
        >
          {/* Semi-circular Protractor backdrop */}
          <path
            d={`M${cx - 122},${cy} A122,122 0 0,1 ${cx + 122},${cy}`}
            fill="#0f172a"
            stroke="#334155"
            strokeWidth="1.5"
          />
          {/* Tick marks every 15 deg */}
          {[-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75].map((tickDeg) => {
            const tr = (tickDeg * Math.PI) / 180;
            const x1 = cx + 114 * Math.sin(tr);
            const y1 = cy - 114 * Math.cos(tr);
            const x2 = cx + 122 * Math.sin(tr);
            const y2 = cy - 122 * Math.cos(tr);
            return (
              <line
                key={tickDeg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#475569"
                strokeWidth="1.3"
              />
            );
          })}

          {/* Plane Mirror MM' */}
          <rect
            x="48"
            y={cy}
            width="374"
            height="14"
            rx="2"
            fill="#bae6fd"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <text x="36" y={cy + 11} textAnchor="end" fontSize="11" fontWeight="700" fill="#7dd3fc">
            M
          </text>
          <text x="434" y={cy + 11} textAnchor="start" fontSize="11" fontWeight="700" fill="#7dd3fc">
            M&apos;
          </text>
          <text x={cx} y={cy + 28} textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">
            মসৃণ সমতল প্রতিফলক পৃষ্ঠ (দর্পণ MM&apos;)
          </text>

          {/* Normal Line ON */}
          <g opacity={dimOthers("normal")}>
            <line
              x1={cx}
              y1="28"
              x2={cx}
              y2={cy}
              stroke="#10b981"
              strokeWidth={highlight === "normal" ? "2.8" : "2"}
              strokeDasharray="5 4"
            />
            <text x={cx} y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#34d399">
              N (অভিলম্ব)
            </text>
          </g>

          {/* Angle Arcs (i and r) */}
          {angleDeg > 0 && (
            <g opacity={dimOthers("angles")}>
              <path
                d={`M${cx},${cy - arcR} A${arcR},${arcR} 0 0,0 ${incArcX},${incArcY} L${cx},${cy} Z`}
                fill="#facc15"
                opacity="0.22"
              />
              <path
                d={`M${cx},${cy - arcR} A${arcR},${arcR} 0 0,1 ${refArcX},${refArcY} L${cx},${cy} Z`}
                fill="#38bdf8"
                opacity="0.22"
              />
              <text
                x={cx - (arcR + 18) * Math.sin(rad / 2)}
                y={cy - (arcR + 18) * Math.cos(rad / 2)}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#fde047"
              >
                i = {toBanglaDigits(angleDeg)}°
              </text>
              <text
                x={cx + (arcR + 18) * Math.sin(rad / 2)}
                y={cy - (arcR + 18) * Math.cos(rad / 2)}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#7dd3fc"
              >
                r = {toBanglaDigits(angleDeg)}°
              </text>
            </g>
          )}

          {/* Incident Ray AO */}
          <g opacity={dimOthers("incident")}>
            <line
              x1={ax}
              y1={ay}
              x2={cx}
              y2={cy}
              stroke="#facc15"
              strokeWidth={highlight === "incident" ? "3.8" : "2.8"}
              strokeLinecap="round"
            />
            <text
              x={ax - 10}
              y={ay - 6}
              textAnchor="end"
              fontSize="10.5"
              fontWeight="700"
              fill="#fde047"
            >
              A (আপতিত রশ্মি)
            </text>
          </g>

          {/* Reflected Ray OB */}
          <g opacity={dimOthers("reflected")}>
            <line
              x1={cx}
              y1={cy}
              x2={bx}
              y2={by}
              stroke="#38bdf8"
              strokeWidth={highlight === "reflected" ? "3.8" : "2.8"}
              strokeLinecap="round"
            />
            <text
              x={bx + 10}
              y={by - 6}
              textAnchor="start"
              fontSize="10.5"
              fontWeight="700"
              fill="#7dd3fc"
            >
              B (প্রতিফলিত রশ্মি)
            </text>
          </g>

          {/* Point of Incidence O */}
          <g opacity={dimOthers("point")}>
            <circle
              cx={cx}
              cy={cy}
              r={highlight === "point" ? 7 : 5}
              fill="#f43f5e"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x={cx + 12} y={cy - 6} fontSize="10.5" fontWeight="700" fill="#fda4af">
              O (আপতন বিন্দু)
            </text>
          </g>

          {/* Animated light photon */}
          <circle ref={photonRef} cx={ax} cy={ay} r="4.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />

          <text x={cx} y="210" textAnchor="middle" fontSize="10" fontWeight="600" fill="#cbd5e1">
            {angleDeg === 0
              ? "খাড়া ০° কোণে (অভিলম্ব বরাবর) পড়লে আলো ঠিক একই পথে (০° কোণে) ফিরে যায়!"
              : "আপতিত রশ্মি, অভিলম্ব ও প্রতিফলিত রশ্মি একই সমতলে আছে এবং ∠i = ∠r"}
          </text>
        </svg>
      </div>

      {/* Angle Slider & Readout */}
      <div className="mt-3 grid gap-3 sm:grid-cols-[1.5fr_1fr]">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="mb-1 flex justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span>আপতন কোণ (i) পরিবর্তন করো</span>
            <span>{toBanglaDigits(angleDeg)}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={72}
            step={1}
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            aria-label="আপতন কোণ পরিবর্তন"
            className="w-full accent-sky-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl bg-amber-50 p-2.5 dark:bg-amber-950/30">
            <div className="text-[11px] text-amber-800 dark:text-amber-300">আপতন কোণ (∠i)</div>
            <div className="text-base font-extrabold text-amber-900 dark:text-amber-200">
              {toBanglaDigits(angleDeg)}°
            </div>
          </div>
          <div className="rounded-xl bg-sky-50 p-2.5 dark:bg-sky-950/30">
            <div className="text-[11px] text-sky-800 dark:text-sky-300">প্রতিফলন কোণ (∠r)</div>
            <div className="text-base font-extrabold text-sky-900 dark:text-sky-200">
              {toBanglaDigits(angleDeg)}°
            </div>
          </div>
        </div>
      </div>

      {/* Playback & Speed Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
          >
            {isPlaying ? "বিরতি (Pause)" : "চালু (Play)"}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            পুনরায় (Replay)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">গতি:</span>
          {[0.25, 0.5, 1].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => handleSpeedChange(rate)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                speed === rate
                  ? "bg-sky-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {toBanglaDigits(rate)}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
