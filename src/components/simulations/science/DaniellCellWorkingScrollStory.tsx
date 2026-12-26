"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface StoryStep {
  id: number;
  tag: string;
  title: string;
  body: string;
  stageCaption: string;
}

const STEPS: StoryStep[] = [
  {
    id: 0,
    tag: "ধাপ ১ · কোষের গঠন ও প্রস্তুতি",
    title: "দুটি আলাদা পাত্রে Zn/ZnSO₄ ও Cu/CuSO₄, তার ও KCl লবণ সেতু!",
    body: "বাম পাত্রে ZnSO₄ দ্রবণে ডোবানো Zn দণ্ড (অ্যানোড −) এবং ডান পাত্রে নীল CuSO₄ দ্রবণে ডোবানো Cu দণ্ড (ক্যাথোড +) নেওয়া হয়। শুরুতে দুটি দ্রবণই তড়িৎ নিরপেক্ষ (যতগুলো ধনাত্মক আয়ন, ঠিক ততগুলো SO₄²⁻ আয়ন আছে)। দুটি দণ্ডকে বাইরের তার ও বাল্ব দিয়ে এবং দ্রবণ দুটিকে KCl জেল-ভর্তি U-আকৃতির লবণ সেতু দিয়ে যুক্ত করে পূর্ণ বর্তনী তৈরি করা হয়!",
    stageCaption: "শুরুতে দুটি পাত্রই নিরপেক্ষ: অ্যানোড (Zn/ZnSO₄) · ক্যাথোড (Cu/CuSO₄) · লবণ সেতু (KCl)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · অ্যানোডে জারণ (−)",
    title: "বেশি সক্রিয় Zn দণ্ড ২টি ইলেকট্রন ছেড়ে Zn²⁺ হয়ে দ্রবণে নামে!",
    body: "ধাতুর সক্রিয়তা সিরিজে জিংক (Zn), কপারের (Cu) চেয়ে অনেক উপরে — অর্থাৎ Zn-এর ইলেকট্রন ছাড়ার প্রবণতা বেশি! তাই অ্যানোড দণ্ডের প্রতিটি Zn পরমাণু ২টি ইলেকট্রন (2e⁻) দণ্ডের গায়েই রেখে নিজে বর্ণহীন Zn²⁺ আয়ন হয়ে দ্রবণে নেমে আসে: Zn(s) → Zn²⁺(aq) + 2e⁻। দণ্ডের গায়ে বাড়তি e⁻ জমা হওয়ায় Zn দণ্ডটি ঋণাত্মক (−) চার্জযুক্ত হয় এবং সময়ের সাথে ক্ষয় হয়ে পাতলা হতে থাকে!",
    stageCaption: "অ্যানোড (−) জারণ: Zn → Zn²⁺ + 2e⁻ (Zn দণ্ড ক্ষয় হয়, দ্রবণে Zn²⁺ বাড়ে!)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · তারে ইলেকট্রন ও বিদ্যুৎ প্রবাহ!",
    title: "ছাড়া 2e⁻ তার বেয়ে Zn → Cu দিকে ছোটে — বাল্ব জ্বলে ওঠে!",
    body: "অ্যানোড দণ্ডে (Zn) ঋণাত্মক ইলেকট্রন জমে গিয়ে উচ্চ ইলেকট্রন-চাপ তৈরি হয়, আর ক্যাথোডের (Cu) দিকে Cu²⁺ আয়ন ইলেকট্রন টানতে চায়! ফলে বাইরের পরিবাহী তার দিয়ে 2e⁻ অবিরাম Zn → Cu দিকে প্রবাহিত হয় — আর পথে থাকা বাল্বটি উজ্জ্বলভাবে জ্বলে ওঠে! (মনে রেখো: প্রচলিত বিদ্যুৎ প্রবাহের দিক ইলেকট্রনের ঠিক উল্টো, অর্থাৎ Cu → Zn দিকে!)",
    stageCaption: "ইলেকট্রন প্রবাহ: Zn → Cu  ·  প্রচলিত বিদ্যুৎ প্রবাহ: Cu → Zn (প্রায় 1.10 V)!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · ক্যাথোডে বিজারণ (+)",
    title: "নীল Cu²⁺ আয়ন ওই 2e⁻ নিয়ে লালচে Cu হয়ে দণ্ডে জমে!",
    body: "তার বেয়ে আসা 2e⁻ যখন Cu দণ্ডে পৌঁছায়, তখন ডান পাত্রের দ্রবণে থাকা নীল রঙের Cu²⁺ আয়নগুলো দণ্ডের গায়ে ছুটে এসে ওই 2e⁻ গ্রহণ করে (বিজারণ): Cu²⁺(aq) + 2e⁻ → Cu(s)। ফলে নিরপেক্ষ লালচে-বাদামি তামা (Cu) দণ্ডের গায়ে জমে দণ্ডটি মোটা হতে থাকে, এবং দ্রবণে নীল Cu²⁺ কমে যাওয়ায় নীল রঙ ধীরে ধীরে ফিকে হয়ে যায়!",
    stageCaption: "ক্যাথোড (+) বিজারণ: Cu²⁺ + 2e⁻ → Cu (Cu দণ্ড মোটা হয়, নীল রঙ হালকা হয়!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · লবণ সেতুর আসল কাজ!",
    title: "লবণ সেতু থেকে Cl⁻ অ্যানোডে ও K⁺ ক্যাথোডে গিয়ে চার্জ সমান রাখে!",
    body: "একটু ভাবো — অ্যানোড পাত্রে একের পর এক Zn²⁺ ঢুকলে সেখানে অতিরিক্ত ধনাত্মক (+) চার্জ জমে যেত, আর ক্যাথোড পাত্রে Cu²⁺ কমে গিয়ে অতিরিক্ত ঋণাত্মক SO₄²⁻ জমে যেত! তখন আর e⁻ চলাচল করতে পারত না, বিক্রিয়া মুহূর্তেই বন্ধ হয়ে যেত! তাই লবণ সেতু (KCl/KNO₃ জেল) থেকে ঋণাত্মক Cl⁻ আয়ন অ্যানোড পাত্রে ও ধনাত্মক K⁺ আয়ন ক্যাথোড পাত্রে নেমে এসে দুই পাত্রকে তড়িৎ নিরপেক্ষ রাখে ও অভ্যন্তরীণ বর্তনী পূর্ণ করে!",
    stageCaption: "লবণ সেতুর ২ কাজ: (১) অভ্যন্তরীণ বর্তনী পূর্ণ করা (২) দুই পাত্রের তড়িৎ নিরপেক্ষতা রক্ষা!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · পূর্ণ কোষ বিক্রিয়া ও কোষ সংকেত!",
    title: "2e⁻ কেটে দিয়ে পাই: Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)!",
    body: "এবার জারণ (Zn → Zn²⁺ + 2e⁻) ও বিজারণ (Cu²⁺ + 2e⁻ → Cu) অর্ধ-বিক্রিয়া দুটি যোগ করলে বামের ও ডানের 2e⁻ কেটে গিয়ে পাই পূর্ণ আয়নিক সমীকরণ: Zn + Cu²⁺ → Zn²⁺ + Cu। দর্শক আয়ন SO₄²⁻ যোগ করলেই পাই: Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)! একে সংক্ষেপে লেখা হয় Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s) — যেখানে “|” হলো দণ্ড-দ্রবণের সংযোগস্থল এবং “||” হলো লবণ সেতু!",
    stageCaption: "পূর্ণ কোষ সংকেত: Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s) · প্রমাণ বিভব ≈ 1.10 V ✓",
  },
];

export function DaniellCellWorkingScrollStory() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;
    const updateActive = () => {
      rafId = null;
      const isDesktop = window.innerWidth >= 768;
      const focalY = window.innerHeight * (isDesktop ? 0.46 : 0.68);
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - focalY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveStep(closestIdx);
    };
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useGSAP(
    () => {
      const eWire = ".dc-e-wire";
      const znIon = ".dc-zn-ion";
      const cuDep = ".dc-cu-dep";
      const bridgeIons = ".dc-bridge-ions";

      if (activeStep >= 2) {
        gsap.fromTo(
          eWire,
          { x: -120, opacity: 1 },
          { x: 120, opacity: 1, duration: 1.05, repeat: -1, ease: "none" }
        );
      } else {
        gsap.set(eWire, { opacity: 0 });
      }

      gsap.to(znIon, {
        y: activeStep >= 1 ? 18 : 0,
        opacity: activeStep >= 1 ? 1 : 0,
        duration: 0.55,
      });
      gsap.to(cuDep, {
        opacity: activeStep >= 3 ? 1 : 0,
        duration: 0.45,
      });
      gsap.to(bridgeIons, {
        opacity: activeStep >= 4 ? 1 : 0.25,
        duration: 0.45,
      });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const bulbLit = activeStep >= 2;

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      <div className="order-2 space-y-4 md:order-1 md:space-y-12 md:py-6">
        {STEPS.map((item, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;
          return (
            <button
              key={item.id}
              type="button"
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              onClick={() => {
                setActiveStep(idx);
                stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className={cn(
                "block w-full cursor-pointer rounded-2xl border border-l-4 p-4 text-left transition-all duration-200 sm:p-5",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-2 flex items-center gap-2.5">
                <span
                  className={cn(
                    "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {toBanglaDigits(idx + 1)}
                </span>
                <span className={cn("text-[11px] font-bold transition-colors", isActive || isPassed ? "text-accent" : "text-subtle")}>
                  {item.tag}
                </span>
              </div>
              <div className="text-[15px] font-bold leading-snug text-foreground sm:text-base">{item.title}</div>
              <div className={cn("mt-1.5 text-[13.5px] leading-relaxed sm:text-sm", isActive ? "text-foreground" : "text-foreground/85")}>
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · ডেনিয়েল কোষের কার্যপ্রণালি · ধাপ {toBanglaDigits(activeStep + 1)} / ৬
              </div>
              <div className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">{step.title}</div>
            </div>
            <div className="flex items-center gap-1">
              {STEPS.map((dot, idx) => (
                <button
                  key={dot.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep ? "w-5 bg-accent" : idx < activeStep ? "w-2 bg-accent/45" : "w-2 bg-border-strong"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg viewBox="0 0 470 222" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label={`ডেনিয়েল কোষের কার্যপ্রণালি ধাপ ${toBanglaDigits(activeStep + 1)}`}>
              {/* Top External Wire */}
              <path d="M90 66 L90 28 L380 28 L380 66" fill="none" stroke="#94a3b8" strokeWidth={2.6} />

              {/* Bulb */}
              <circle cx={235} cy={28} r={16} fill={bulbLit ? "#facc15" : "#1e293b"} stroke={bulbLit ? "#fef08a" : "#64748b"} strokeWidth={2} />
              <text x={235} y={32} textAnchor="middle" fontSize="11" fontWeight="900" fill={bulbLit ? "#422006" : "#94a3b8"}>
                {bulbLit ? "💡" : "○"}
              </text>
              {bulbLit && (
                <text x={235} y={53} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#fde047">
                  e⁻ যাচ্ছে → (বিদ্যুৎ ←)
                </text>
              )}

              {/* Moving electron on wire */}
              <g className="dc-e-wire" transform="translate(235, 28)" style={{ opacity: 0 }}>
                <circle cx={0} cy={0} r={6.5} fill="#fde047" stroke="#0f172a" strokeWidth={1.2} />
                <text x={0} y={2.5} textAnchor="middle" fontSize="6" fontWeight="900" fill="#0f172a">
                  e⁻
                </text>
              </g>

              {/* Left Beaker (Anode: Zn / ZnSO₄) */}
              <rect x={44} y={84} width={144} height={88} rx={10} fill="rgba(148,163,184,0.14)" stroke={activeStep === 1 ? "#fb7185" : "#64748b"} strokeWidth={2} />
              <rect x={47} y={108} width={138} height={61} rx={6} fill="rgba(148,163,184,0.12)" />
              <rect x={76} y={66} width={28} height={84} rx={4} fill="#cbd5e1" stroke="#475569" strokeWidth={1.6} />
              <text x={90} y={106} textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0f172a">
                Zn
              </text>
              <text x={116} y={163} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#e2e8f0">
                অ্যানোড (−) · ZnSO₄
              </text>

              {/* Zn²⁺ leaving rod */}
              <g className="dc-zn-ion" style={{ opacity: 0 }}>
                <circle cx={126} cy={118} r={12} fill="#e2e8f0" stroke="#475569" strokeWidth={1.2} />
                <text x={126} y={121.5} textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#0f172a">
                  Zn²⁺
                </text>
              </g>

              {/* Right Beaker (Cathode: Cu / CuSO₄) */}
              <rect x={282} y={84} width={144} height={88} rx={10} fill="rgba(14,165,233,0.16)" stroke={activeStep === 3 ? "#34d399" : "#38bdf8"} strokeWidth={2} />
              <rect
                x={285}
                y={108}
                width={138}
                height={61}
                rx={6}
                fill={activeStep >= 4 ? "rgba(56,189,248,0.16)" : "rgba(14,165,233,0.32)"}
                style={{ transition: "fill 500ms ease" }}
              />
              <rect x={366} y={66} width={28} height={84} rx={4} fill="#ea580c" stroke="#fed7aa" strokeWidth={1.6} />
              {/* Thickening copper deposit */}
              <rect className="dc-cu-dep" x={358} y={108} width={8} height={42} rx={3} fill="#f97316" style={{ opacity: 0 }} />
              <text x={380} y={106} textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fff7ed">
                Cu
              </text>
              <text x={354} y={163} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#bae6fd">
                ক্যাথোড (+) · CuSO₄
              </text>

              {/* Salt Bridge (U-tube) */}
              <path
                d="M162 128 L162 72 Q162 62 174 62 L296 62 Q308 62 308 72 L308 128"
                fill="none"
                stroke={activeStep === 4 ? "#34d399" : "#6ee7b7"}
                strokeWidth={14}
                strokeLinecap="round"
                opacity={0.42}
              />
              <text x={235} y={76} textAnchor="middle" fontSize="8.2" fontWeight="900" fill="#a7f3d0">
                লবণ সেতু (KCl)
              </text>

              {/* Salt bridge ions moving */}
              <g className="dc-bridge-ions" style={{ opacity: 0.25 }}>
                <rect x={146} y={84} width={32} height={16} rx={8} fill="#881337" stroke="#fb7185" strokeWidth={1} />
                <text x={162} y={95} textAnchor="middle" fontSize="7.6" fontWeight="900" fill="#fecdd3">
                  ←Cl⁻
                </text>
                <rect x={292} y={84} width={32} height={16} rx={8} fill="#0c4a6e" stroke="#38bdf8" strokeWidth={1} />
                <text x={308} y={95} textAnchor="middle" fontSize="7.6" fontWeight="900" fill="#bae6fd">
                  K⁺→
                </text>
              </g>

              {/* Bottom reaction banner */}
              <rect x={22} y={182} width={426} height={30} rx={9} fill={activeStep === 5 ? "rgba(16,185,129,0.18)" : "rgba(30,41,59,0.85)"} stroke={activeStep === 5 ? "#34d399" : "#475569"} strokeWidth={1.2} />
              <text x={235} y={201} textAnchor="middle" fontSize="9.6" fontWeight="800" fill={activeStep === 5 ? "#6ee7b7" : "#f1f5f9"}>
                {activeStep === 0
                  ? "Zn/ZnSO₄ (অ্যানোড)  +  লবণ সেতু  +  Cu/CuSO₄ (ক্যাথোড)"
                  : activeStep === 1
                    ? "অ্যানোডে জারণ: Zn → Zn²⁺ + 2e⁻ (Zn দণ্ড ক্ষয় হচ্ছে!)"
                    : activeStep === 2
                      ? "তারে 2e⁻ প্রবাহ: Zn → Cu (ফলে বাল্ব জ্বলছে!)"
                      : activeStep === 3
                        ? "ক্যাথোডে বিজারণ: Cu²⁺ + 2e⁻ → Cu (Cu দণ্ড মোটা হচ্ছে!)"
                        : activeStep === 4
                          ? "লবণ সেতু: Cl⁻ → অ্যানোড ও K⁺ → ক্যাথোড (নিরপেক্ষতা বজায়!)"
                          : "পূর্ণ বিক্রিয়া: Zn + CuSO₄ → ZnSO₄ + Cu  (Zn | Zn²⁺ || Cu²⁺ | Cu) ✓"}
              </text>
            </svg>
          </div>

          <div className="mt-2.5 hidden rounded-lg bg-surface-muted/60 px-3 py-2 text-xs text-muted sm:block">
            {step.stageCaption}
          </div>
        </div>
      </div>
    </div>
  );
}
