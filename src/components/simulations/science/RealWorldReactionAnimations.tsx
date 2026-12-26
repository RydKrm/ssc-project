"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Activity, Bug, Flame, ShieldCheck, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* 1. Rusting of Iron Lab (3 Test Tube Conditions)                            */
/* -------------------------------------------------------------------------- */

type RustTube = "dry" | "airless" | "both";

export function RustingReactionAnimation() {
  const [tube, setTube] = useState<RustTube>("both");
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const flakes = svgRef.current.querySelectorAll<SVGCircleElement>("[data-rust-flake]");
      if (tube === "both") {
        flakes.forEach((f, i) => {
          gsap.fromTo(
            f,
            { y: 0, opacity: 1 },
            {
              y: 26 + (i % 2) * 10,
              opacity: 0.25,
              duration: 1.4 + (i % 3) * 0.28,
              delay: i * 0.2,
              repeat: -1,
              ease: "power1.in",
            }
          );
        });
      }
    },
    { scope: svgRef, dependencies: [tube], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-orange-300">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ পরীক্ষা ১ · লোহায় মরিচা পড়া (Rusting of Iron)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            মরিচা পড়তে কোন শর্ত দুটি একসাথে দরকার?{" "}
            <span className="font-mono text-orange-200">4Fe + 3O₂ + 2nH₂O → 2Fe₂O₃·nH₂O</span>
          </h4>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2">
        {[
          { id: "dry" as RustTube, lbl: "১. শুধু শুকনো বাতাস" },
          { id: "airless" as RustTube, lbl: "২. শুধু বায়ুশূন্য পানি" },
          { id: "both" as RustTube, lbl: "৩. বাতাস + পানি!" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTube(item.id)}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-center text-[10.5px] font-bold transition-all",
              tube === item.id
                ? item.id === "both"
                  ? "border-orange-400 bg-orange-500/20 text-orange-100"
                  : "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {item.lbl}
          </button>
        ))}
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 202"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="লোহায় মরিচা পড়ার তিনটি শর্তের পরীক্ষা"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={tube === "both" ? "#fdba74" : "#6ee7b7"}>
            {tube === "dry"
              ? "শুধু O₂ আছে (পানি নেই) ⇒ মরিচা পড়ে না! ✓"
              : tube === "airless"
                ? "শুধু H₂O আছে (O₂ নেই) ⇒ মরিচা পড়ে না! ✓"
                : "O₂ + H₂O দুটোই আছে ⇒ লালচে-বাদামি মরিচা জমে ক্ষয় হয়!"}
          </text>

          {/* Test tube */}
          <path
            d="M170 42 L170 144 Q170 164 195 164 L275 164 Q300 164 300 144 L300 42"
            fill="rgba(15,23,42,0.88)"
            stroke="#94a3b8"
            strokeWidth={2.5}
          />

          {/* Dry air stopper + CaCl₂ */}
          {tube === "dry" && (
            <>
              <rect x={166} y={34} width={138} height={14} rx={5} fill="#059669" />
              <text x={235} y={44} textAnchor="middle" fontSize="8" fontWeight="800" fill="#ecfdf5">
                কর্ক + শুকনো O₂
              </text>
              {[190, 212, 235, 258, 278].map((x) => (
                <circle key={x} cx={x} cy={152} r={7} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={1} />
              ))}
              <text x={100} y={154} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#cbd5e1">
                অনার্দ্র CaCl₂ (জলীয় বাষ্প শোষণ)
              </text>
              <line x1={154} y1={152} x2={178} y2={152} stroke="#94a3b8" strokeWidth={1.2} strokeDasharray="3 2" />
            </>
          )}

          {/* Airless water + oil layer */}
          {tube === "airless" && (
            <>
              <rect x={173} y={88} width={124} height={73} rx={8} fill="rgba(56,189,248,0.22)" />
              <rect x={173} y={76} width={124} height={12} rx={3} fill="rgba(250,204,21,0.75)" />
              <text x={378} y={85} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#fde047">
                তেলের স্তর (O₂ ঢুকতে দেয় না!)
              </text>
              <line x1={300} y1={82} x2={322} y2={82} stroke="#fde047" strokeWidth={1.3} strokeDasharray="3 2" />
              <text x={96} y={128} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#7dd3fc">
                ফোটানো পানি (O₂ মুক্ত)
              </text>
            </>
          )}

          {/* Both O₂ and H₂O */}
          {tube === "both" && (
            <>
              <rect x={173} y={102} width={124} height={59} rx={8} fill="rgba(14,165,233,0.24)" />
              <text x={100} y={72} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#7dd3fc">
                বাতাসের O₂
              </text>
              <text x={100} y={128} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#38bdf8">
                পানি (H₂O)
              </text>
              <text x={376} y={108} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fb923c">
                ঝুরঝুরে মরিচা খসে পড়ে!
              </text>
            </>
          )}

          {/* Iron nail */}
          <rect
            x={224}
            y={72}
            width={22}
            height={78}
            rx={6}
            fill={tube === "both" ? "#c2410c" : "#cbd5e1"}
            stroke={tube === "both" ? "#fdba74" : "#64748b"}
            strokeWidth={1.8}
            style={{ transition: "fill 500ms ease, stroke 500ms ease" }}
          />
          <rect
            x={216}
            y={66}
            width={38}
            height={9}
            rx={4}
            fill={tube === "both" ? "#ea580c" : "#94a3b8"}
            style={{ transition: "fill 500ms ease" }}
          />
          <text x={235} y={118} textAnchor="middle" fontSize="9.5" fontWeight="900" fill={tube === "both" ? "#fff7ed" : "#0f172a"}>
            Fe
          </text>

          {/* Falling rust flakes in "both" mode */}
          {tube === "both" &&
            [0, 1, 2, 3, 4].map((i) => (
              <circle
                key={i}
                data-rust-flake
                cx={218 + i * 9}
                cy={126 - (i % 2) * 14}
                r={4.2}
                fill="#ea580c"
                stroke="#fed7aa"
                strokeWidth={0.8}
              />
            ))}

          {/* Bottom verdict bar */}
          <rect
            x={28}
            y={173}
            width={414}
            height={23}
            rx={8}
            fill={tube === "both" ? "rgba(249,115,22,0.14)" : "rgba(16,185,129,0.14)"}
            stroke={tube === "both" ? "#fb923c" : "#34d399"}
            strokeWidth={1.2}
          />
          <text
            x={235}
            y={188}
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill={tube === "both" ? "#fdba74" : "#6ee7b7"}
          >
            {tube === "both"
              ? "Fe (0 → +3 জারণ) · O₂ (0 → −2 বিজারণ) ⇒ মরিচা একটি ধীর রেডক্স বিক্রিয়া!"
              : "সিদ্ধান্ত: অক্সিজেন ও পানির যেকোনো একটি বাদ দিলেই মরিচা পড়া থেমে যায়!"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Corrosion Resistance of Cu & Al vs Iron                                 */
/* -------------------------------------------------------------------------- */

type MetalId = "fe" | "al" | "cu";

const METAL_DATA: Record<
  MetalId,
  {
    lbl: string;
    title: string;
    layerName: string;
    layerColor: string;
    coreColor: string;
    coreLabel: string;
    verdict: string;
    eq: string;
  }
> = {
  fe: {
    lbl: "লোহা (Fe)",
    title: "মরিচা ছিদ্রযুক্ত — তাই O₂ ও H₂O ভেতরে ঢুকে ক্ষয় করতে থাকে!",
    layerName: "ঝুরঝুরে মরিচা (Fe₂O₃·nH₂O)",
    layerColor: "#c2410c",
    coreColor: "#64748b",
    coreLabel: "ভেতরের Fe ক্ষয় হচ্ছে!",
    verdict: "অরক্ষিত: ছিদ্র দিয়ে বাতাস ও পানি ঢোকে → লোহা ক্রমেই ভেঙে শেষ হয়!",
    eq: "4Fe + 3O₂ + 2nH₂O → 2Fe₂O₃·nH₂O (ছিদ্রযুক্ত!)",
  },
  al: {
    lbl: "অ্যালুমিনিয়াম (Al)",
    title: "পাতলা ও শক্ত Al₂O₃ বর্ম — ভেতরে O₂ ঢুকতেই পারে না!",
    layerName: "শক্ত অছিদ্র বর্ম (Al₂O₃)",
    layerColor: "#e2e8f0",
    coreColor: "#94a3b8",
    coreLabel: "ভেতরের Al একদম নিরাপদ!",
    verdict: "সুরক্ষিত: পাতলা অক্সাইড স্তর ঢাল হয়ে ভেতরের ধাতুকে বাঁচিয়ে রাখে! ✓",
    eq: "4Al + 3O₂ → 2Al₂O₃ (অছিদ্র সুরক্ষা স্তর!)",
  },
  cu: {
    lbl: "তামা (Cu)",
    title: "সবুজ ক্ষারীয় কপার কার্বনেট আস্তরণ — ভেতরের Cu নিরাপদ!",
    layerName: "সবুজ প্যাটিনা (CuCO₃·Cu(OH)₂)",
    layerColor: "#34d399",
    coreColor: "#ea580c",
    coreLabel: "ভেতরের Cu একদম নিরাপদ!",
    verdict: "সুরক্ষিত: সবুজ আবরণ বর্মের মতো কাজ করে তামার ক্ষয় রোধ করে! ✓",
    eq: "2Cu + O₂ + CO₂ + H₂O → CuCO₃·Cu(OH)₂",
  },
};

export function MetalCorrosionShieldAnimation() {
  const [metal, setMetal] = useState<MetalId>("al");
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const attacks = svgRef.current.querySelectorAll<SVGGElement>("[data-o2-hit]");
      attacks.forEach((node, idx) => {
        if (metal === "fe") {
          gsap.fromTo(
            node,
            { y: 0, opacity: 1 },
            { y: 84, opacity: 0.35, duration: 1.35, delay: idx * 0.25, repeat: -1, ease: "power1.in" }
          );
        } else {
          const tl = gsap.timeline({ repeat: -1, delay: idx * 0.28 });
          tl.fromTo(
            node,
            { y: 0, x: 0, opacity: 1 },
            { y: 42, x: 0, duration: 0.55, ease: "power2.in" }
          ).to(node, {
            y: 4,
            x: idx % 2 === 0 ? -24 : 24,
            opacity: 0.2,
            duration: 0.65,
            ease: "power2.out",
          });
        }
      });
    },
    { scope: svgRef, dependencies: [metal], revertOnUpdate: true }
  );

  const info = METAL_DATA[metal];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ২ · Al ও Cu-এর ক্ষয়রোধ (বনাম Fe)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">{info.title}</h4>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2">
        {(["fe", "al", "cu"] as MetalId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setMetal(id)}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-all",
              metal === id
                ? id === "fe"
                  ? "border-orange-400 bg-orange-500/20 text-orange-100"
                  : "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {METAL_DATA[id].lbl}
          </button>
        ))}
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 202"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="লোহা বনাম অ্যালুমিনিয়াম ও তামার ক্ষয়রোধের তুলনা"
        >
          <text x={235} y={19} textAnchor="middle" fontSize="10.4" fontWeight="800" fill="#e2e8f0">
            {info.eq}
          </text>

          {/* Attacking O₂ / H₂O particles */}
          {[120, 200, 270, 350].map((cx, i) => (
            <g key={cx} data-o2-hit transform={`translate(${cx}, 46)`}>
              <circle cx={0} cy={0} r={12} fill={i % 2 === 0 ? "#fb7185" : "#38bdf8"} stroke="#0f172a" strokeWidth={1.3} />
              <text x={0} y={3.5} textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#0f172a">
                {i % 2 === 0 ? "O₂" : "H₂O"}
              </text>
            </g>
          ))}

          {/* Protective or Flaky Surface Layer */}
          <rect
            x={72}
            y={94}
            width={326}
            height={22}
            rx={6}
            fill={info.layerColor}
            stroke={metal === "fe" ? "#fdba74" : "#f8fafc"}
            strokeWidth={1.8}
            strokeDasharray={metal === "fe" ? "8 6" : undefined}
          />
          <text x={235} y={109} textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#0f172a">
            {info.layerName}
          </text>

          {/* Core Metal Block */}
          <rect x={72} y={118} width={326} height={46} rx={8} fill={info.coreColor} stroke="#cbd5e1" strokeWidth={1.4} />
          <text x={235} y={145} textAnchor="middle" fontSize="12" fontWeight="900" fill={metal === "cu" ? "#fff7ed" : "#0f172a"}>
            {info.coreLabel}
          </text>

          {/* Bottom verdict */}
          <rect
            x={26}
            y={173}
            width={418}
            height={23}
            rx={8}
            fill={metal === "fe" ? "rgba(249,115,22,0.14)" : "rgba(16,185,129,0.14)"}
            stroke={metal === "fe" ? "#fb923c" : "#34d399"}
            strokeWidth={1.2}
          />
          <text x={235} y={188} textAnchor="middle" fontSize="9.1" fontWeight="800" fill={metal === "fe" ? "#fdba74" : "#6ee7b7"}>
            {info.verdict}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Ant / Bee Sting Relief Animation (Acid + Base → Neutral)                */
/* -------------------------------------------------------------------------- */

export function StingNeutralizationAnimation() {
  const [treated, setTreated] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const bubbles = svgRef.current.querySelectorAll<SVGCircleElement>("[data-co2-bub]");
      if (treated) {
        bubbles.forEach((b, i) => {
          gsap.fromTo(
            b,
            { y: 12, opacity: 0.9 },
            { y: -42, opacity: 0, duration: 1.25, delay: i * 0.25, repeat: -1, ease: "power1.out" }
          );
        });
      }
    },
    { scope: svgRef, dependencies: [treated], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-rose-300">
            <Bug className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ৩ · পিঁপড়া/মৌমাছির কামড়ের জ্বালা নিরাময়
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            ফর্মিক এসিড + বেকিং সোডা → প্রশমন!{" "}
            <span className="font-mono text-emerald-200">HCOOH + NaHCO₃ → HCOONa + H₂O + CO₂↑</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setTreated((t) => !t)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors",
            treated
              ? "border-rose-400/70 bg-rose-500/20 text-rose-100 hover:bg-rose-500/30"
              : "border-emerald-400 bg-emerald-500/20 text-emerald-100 hover:bg-emerald-500/30"
          )}
        >
          {treated ? "কামড়ের পরের অবস্থা দেখাও" : "বেকিং সোডা (NaHCO₃) লাগাও!"}
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 192"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="পিঁপড়ার কামড়ের ফর্মিক এসিড বেকিং সোডা দিয়ে প্রশমিত হওয়া"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={treated ? "#6ee7b7" : "#fda4af"}>
            {treated
              ? "প্রশমন সম্পন্ন! pH ~7 → জ্বালা কমে গেছে! ✓"
              : "কামড়ে ত্বকে ফর্মিক এসিড (HCOOH) ঢুকেছে → pH ~3 (জ্বালা!)"}
          </text>

          {/* Skin surface */}
          <rect x={44} y={118} width={382} height={42} rx={12} fill={treated ? "#064e3b" : "#7f1d1d"} stroke={treated ? "#34d399" : "#fb7185"} strokeWidth={2} style={{ transition: "fill 500ms ease, stroke 500ms ease" }} />
          <text x={235} y={144} textAnchor="middle" fontSize="11" fontWeight="800" fill="#f8fafc">
            {treated
              ? "শান্ত ত্বক: লবণ (HCOONa) + পানি (H₂O) তৈরি হয়েছে"
              : "আক্রান্ত ত্বক: HCOOH এসিডের কারণে লাল ও জ্বালা!"}
          </text>

          {/* Acid / Base pills above skin */}
          <rect x={68} y={64} width={130} height={36} rx={10} fill="rgba(244,63,94,0.16)" stroke="#fb7185" strokeWidth={1.4} />
          <text x={133} y={86} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#fda4af">
            HCOOH (এসিড)
          </text>

          {treated ? (
            <>
              <rect x={272} y={64} width={130} height={36} rx={10} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.4} />
              <text x={337} y={86} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#7dd3fc">
                NaHCO₃ (মৃদু ক্ষার)
              </text>
              <text x={235} y={86} textAnchor="middle" fontSize="16" fontWeight="900" fill="#fde047">
                +
              </text>
              {[190, 224, 252, 280].map((cx, i) => (
                <circle key={cx} data-co2-bub cx={cx} cy={104 - (i % 2) * 8} r={5} fill="#bae6fd" opacity={0.85} />
              ))}
              <text x={235} y={48} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#bae6fd">
                CO₂↑ বুদবুদ
              </text>
            </>
          ) : (
            <text x={332} y={86} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#fca5a5">
              ক্ষার দেওয়া হয়নি → জ্বালা চলছে!
            </text>
          )}

          {/* pH strip */}
          <rect x={80} y={168} width={310} height={18} rx={9} fill="#1e293b" />
          <rect
            x={80}
            y={168}
            width={treated ? 155 : 68}
            height={18}
            rx={9}
            fill={treated ? "#34d399" : "#fb7185"}
            style={{ transition: "all 550ms ease" }}
          />
          <text x={235} y={180.5} textAnchor="middle" fontSize="8.6" fontWeight="900" fill="#0f172a">
            {treated ? "নিরপেক্ষ pH ≈ 7" : "অম্লীয় pH ≈ 3"}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Cellular Respiration Energy Animation                                   */
/* -------------------------------------------------------------------------- */

export function RespirationEnergyAnimation() {
  const [running, setRunning] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      if (running) {
        gsap.fromTo(
          q("[data-resp-in]"),
          { x: -18, opacity: 0.3 },
          { x: 16, opacity: 1, duration: 1.1, repeat: -1, ease: "power1.inOut" }
        );
        gsap.fromTo(
          q("[data-resp-out]"),
          { x: -14, opacity: 0.4 },
          { x: 20, opacity: 1, duration: 1.1, repeat: -1, ease: "power1.inOut" }
        );
        gsap.fromTo(
          q("[data-atp-glow]"),
          { opacity: 0.55 },
          { opacity: 1, duration: 0.7, repeat: -1, yoyo: true, ease: "sine.inOut" }
        );
      }
    },
    { scope: svgRef, dependencies: [running], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ৪ · কোষে শ্বসন প্রক্রিয়া (Respiration)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            <span className="font-mono text-amber-200">C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + শক্তি (ATP ও তাপ)</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="cursor-pointer rounded-lg border border-amber-400/70 bg-amber-500/20 px-3 py-1.5 text-[11px] font-bold text-amber-100 hover:bg-amber-500/30"
        >
          {running ? "বিরতি" : "শ্বসন চালাও!"}
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 198"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="কোষের মাইটোকন্ড্রিয়ায় গ্লুকোজ ও অক্সিজেন বিক্রিয়ায় ATP শক্তি উৎপাদন"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#fde68a">
            শরীরের ৩৭°C তাপমাত্রায় ধাপে ধাপে ঘটে — তাই কোষ পুড়ে যায় না!
          </text>

          {/* Inputs left */}
          <g data-resp-in>
            <rect x={22} y={54} width={104} height={36} rx={10} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.5} />
            <text x={74} y={76} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#bae6fd">
              গ্লুকোজ (C₆H₁₂O₆)
            </text>

            <rect x={22} y={108} width={104} height={36} rx={10} fill="rgba(251,113,133,0.16)" stroke="#fb7185" strokeWidth={1.5} />
            <text x={74} y={130} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fecdd3">
              6O₂ (শ্বাসের বাতাস)
            </text>
          </g>

          {/* Center Mitochondrion */}
          <ellipse cx={235} cy={98} rx={78} ry={48} fill="#78350f" stroke="#fbbf24" strokeWidth={2.6} />
          <path
            d="M174 96 Q192 66 212 96 T250 96 T294 96"
            fill="none"
            stroke="rgba(254,240,138,0.45)"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <text x={235} y={89} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#fef08a">
            মাইটোকন্ড্রিয়া
          </text>
          <text x={235} y={106} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fde68a">
            (কোষের পাওয়ার হাউস!)
          </text>
          <text x={235} y={122} textAnchor="middle" fontSize="8" fontWeight="800" fill="#fdba74">
            এনজাইম · ৩৭°C
          </text>

          {/* Outputs right */}
          <g data-resp-out>
            <rect x={342} y={40} width={108} height={32} rx={10} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.5} />
            <text x={396} y={60} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#6ee7b7">
              6CO₂ (নিঃশ্বাসে বেরোয়)
            </text>

            <rect x={342} y={82} width={108} height={32} rx={10} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.5} />
            <text x={396} y={102} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#7dd3fc">
              6H₂O (পানি)
            </text>

            <rect data-atp-glow x={342} y={124} width={108} height={32} rx={10} fill="rgba(251,191,36,0.28)" stroke="#fde047" strokeWidth={2} />
            <text x={396} y={144} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#fef08a">
              ATP শক্তি + তাপ!
            </text>
          </g>

          {/* Bottom redox tag */}
          <rect x={28} y={166} width={414} height={24} rx={8} fill="rgba(251,191,36,0.12)" stroke="#fbbf24" strokeWidth={1.2} />
          <text x={235} y={182} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fde68a">
            এটি একটি তাপোৎপাদী রেডক্স বিক্রিয়া: গ্লুকোজের C (0 → +4 জারণ) · O₂ (0 → −2 বিজারণ)!
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Natural Gas Combustion Animation (Complete vs Incomplete)               */
/* -------------------------------------------------------------------------- */

export function NaturalGasCombustionAnimation() {
  const [complete, setComplete] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);
      gsap.to(q("[data-gas-flame]"), {
        scaleY: complete ? 1.14 : 1.24,
        scaleX: complete ? 1.04 : 1.1,
        transformOrigin: "center bottom",
        duration: complete ? 0.24 : 0.36,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: svgRef, dependencies: [complete], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-sky-300">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ৫ · জ্বালানি হিসেবে প্রাকৃতিক গ্যাস (CH₄)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {complete
              ? "পর্যাপ্ত O₂ → পূর্ণ দহন (নীল শিখা!)"
              : "কম O₂ → অপূর্ণ দহন (হলুদ শিখা ও বিষাক্ত CO!)"}
          </h4>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2">
        <button
          type="button"
          onClick={() => setComplete(true)}
          className={cn(
            "cursor-pointer rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-all",
            complete
              ? "border-sky-400 bg-sky-500/20 text-sky-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          পর্যাপ্ত O₂ (পূর্ণ দহন · নীল)
        </button>
        <button
          type="button"
          onClick={() => setComplete(false)}
          className={cn(
            "cursor-pointer rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-all",
            !complete
              ? "border-amber-400 bg-amber-500/20 text-amber-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          কম O₂ (অপূর্ণ দহন · হলুদ)
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 198"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="প্রাকৃতিক গ্যাসের পূর্ণ বনাম অপূর্ণ দহন শিখা"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="10.8" fontWeight="800" fill={complete ? "#7dd3fc" : "#fdba74"}>
            {complete
              ? "CH₄ + 2O₂ → CO₂ + 2H₂O + প্রচুর তাপ (ΔH ≈ −890 kJ/mol)"
              : "2CH₄ + 3O₂ → 2CO (বিষাক্ত!) + 4H₂O + কম তাপ ও কালি"}
          </text>

          {/* Gas stove burner */}
          <rect x={165} y={138} width={140} height={14} rx={5} fill="#475569" stroke="#94a3b8" strokeWidth={1.5} />
          <text x={235} y={163} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#cbd5e1">
            গ্যাসের চুলা (প্রধান উপাদান: মিথেন CH₄)
          </text>

          {/* Animated Flame */}
          <g data-gas-flame transform="translate(235, 138)">
            <path
              d="M-36 0 Q-22 -48 0 -76 Q22 -48 36 0 Z"
              fill={complete ? "rgba(56,189,248,0.85)" : "rgba(249,115,22,0.82)"}
            />
            <path
              d="M-18 0 Q-10 -32 0 -48 Q10 -32 18 0 Z"
              fill={complete ? "rgba(224,242,254,0.92)" : "rgba(253,224,71,0.92)"}
            />
          </g>

          {/* Left side label: Air Supply */}
          <rect x={24} y={76} width={118} height={46} rx={10} fill={complete ? "rgba(56,189,248,0.14)" : "rgba(244,63,94,0.14)"} stroke={complete ? "#38bdf8" : "#fb7185"} strokeWidth={1.3} />
          <text x={83} y={96} textAnchor="middle" fontSize="9.6" fontWeight="800" fill={complete ? "#7dd3fc" : "#fda4af"}>
            {complete ? "পর্যাপ্ত O₂ প্রবেশ" : "O₂-এর ঘাটতি!"}
          </text>
          <text x={83} y={112} textAnchor="middle" fontSize="8.4" fill="#cbd5e1">
            {complete ? "পরিষ্কার নীল শিখা" : "হলুদ ধোঁয়াটে শিখা"}
          </text>

          {/* Right side label: Products */}
          <rect x={328} y={76} width={118} height={46} rx={10} fill={complete ? "rgba(16,185,129,0.14)" : "rgba(249,115,22,0.14)"} stroke={complete ? "#34d399" : "#fb923c"} strokeWidth={1.3} />
          <text x={387} y={96} textAnchor="middle" fontSize="9.6" fontWeight="800" fill={complete ? "#6ee7b7" : "#fdba74"}>
            {complete ? "CO₂ + H₂O" : "CO (বিষাক্ত!) + কালি"}
          </text>
          <text x={387} y={112} textAnchor="middle" fontSize="8.4" fill="#cbd5e1">
            {complete ? "বেশি তাপ পাওয়া যায়!" : "তাপ কম + স্বাস্থ্যঝুঁকি!"}
          </text>

          {/* Bottom redox check */}
          <rect x={28} y={171} width={414} height={22} rx={8} fill={complete ? "rgba(56,189,248,0.12)" : "rgba(249,115,22,0.14)"} stroke={complete ? "#38bdf8" : "#fb923c"} strokeWidth={1.1} />
          <text x={235} y={185.5} textAnchor="middle" fontSize="9" fontWeight="800" fill={complete ? "#bae6fd" : "#fed7aa"}>
            {complete
              ? "C (−4 → +4 জারণ) · O₂ (0 → −2 বিজারণ) ⇒ রান্নাঘরে সবসময় জানালা খোলা রাখো!"
              : "অক্সিজেন কম হলে CO গ্যাস জমে মারাত্মক বিপদ হতে পারে — তাই বায়ু চলাচল জরুরি!"}
          </text>
        </svg>
      </div>
    </div>
  );
}
