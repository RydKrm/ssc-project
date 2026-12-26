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
    tag: "নিয়ম ১ · মুক্ত মৌল",
    title: "মুক্ত মৌল বা সমমৌলিক অণুর জারণ সংখ্যা সবসময় শূন্য (0)!",
    body: "একটি একা পরমাণু (Na, Zn, Fe) অথবা একই মৌলের দুটি পরমাণু (H₂, O₂, N₂, Cl₂) যখন জুড়ে থাকে, তখন কেউ কারো চেয়ে বেশি ইলেকট্রন টানতে পারে না! সমান টানাটানির কারণে সবার জারণ সংখ্যা হয় 0।",
    stageCaption: "মুক্ত মৌল ও একই মৌলের অণুতে ইলেকট্রন সমানভাবে থাকে ⇒ জারণ সংখ্যা = 0।",
  },
  {
    id: 1,
    tag: "নিয়ম ২ · নিরপেক্ষ যৌগ",
    title: "নিরপেক্ষ যৌগের সব পরমাণুর জারণ সংখ্যার মোট যোগফল = 0!",
    body: "কোনো যৌগের মাথার ওপর যদি কোনো + বা − চার্জ না থাকে, তবে ভেতরের ধনাত্মক আর ঋণাত্মক মানগুলো মিলে ঠিক শূন্য হয়ে যায়! যেমন H₂O-তে: ২টি H = 2(+1) = +2 এবং ১টি O = −2; মোট যোগফল (+2) + (−2) = 0!",
    stageCaption: "H₂O একটি নিরপেক্ষ যৌগ: (+2) + (−2) = 0 ✓",
  },
  {
    id: 2,
    tag: "নিয়ম ৩ · একপরমাণুক আয়ন",
    title: "একটি পরমাণু দিয়ে তৈরি আয়নের জারণ সংখ্যা = তার নিজের চার্জ!",
    body: "এখানে আলাদা হিসাব করার কিছুই নেই — মাথায় যে চার্জ লেখা আছে, চিহ্নসহ সেটিই তার জারণ সংখ্যা! যেমন Na⁺ = +1, Mg²⁺ = +2, Fe³⁺ = +3, Cl⁻ = −1 এবং O²⁻ = −2।",
    stageCaption: "একপরমাণুক আয়নে চার্জ ও জারণ সংখ্যা হুবহু এক!",
  },
  {
    id: 3,
    tag: "নিয়ম ৪ · বহুপরমাণুক আয়ন",
    title: "বহুপরমাণুক আয়নে মোট যোগফল 0 নয় — আয়নের মোট চার্জের সমান!",
    body: "SO₄²⁻ বা NH₄⁺-এর মতো যৌগমূলক আয়নের মাথার ওপর কিন্তু চার্জ থাকে! তাই সব পরমাণুর জারণ সংখ্যা যোগ করে ডান পাশে 0 না বসিয়ে ওই আয়নের চার্জ বসাবে: SO₄²⁻-এ যোগফল = −2, আর NH₄⁺-এ যোগফল = +1!",
    stageCaption: "চার্জযুক্ত আয়নে ডান পাশে 0 নয়, আয়নের মোট চার্জই বসাতে হয়!",
  },
  {
    id: 4,
    tag: "নিয়ম ৫ · ফিক্সড মৌল",
    title: "যৌগে গ্রুপ-১ (+1), গ্রুপ-২ (+2) ও ফ্লোরিন (−1) কখনো বদলায় না!",
    body: "এই কয়েকটি মৌল যৌগে ঢুকলে একদম নিয়ম মেনে চলে: গ্রুপ-১ ক্ষার ধাতু (Li, Na, K) সবসময় +1, গ্রুপ-২ মৃৎক্ষার ধাতু (Be, Mg, Ca) সবসময় +2, এবং সবচেয়ে তড়িৎ ঋণাত্মক মৌল ফ্লোরিন (F) সবসময় −1!",
    stageCaption: "অংক করার সময় Li/Na/K (+1), Mg/Ca (+2) ও F (−1) চোখ বন্ধ করে বসাতে পারো!",
  },
  {
    id: 5,
    tag: "নিয়ম ৬ · হাইড্রোজেন (ব্যতিক্রমসহ)",
    title: "হাইড্রোজেন (H) সাধারণত +1 — কিন্তু ধাতব হাইড্রাইডে −1!",
    body: "অধাতুর সাথে থাকলে (যেমন HCl, H₂O, NH₃) হাইড্রোজেনের জারণ সংখ্যা +1। ব্যতিক্রম: শক্তিশালী ধাতুর সাথে ধাতব হাইড্রাইড (যেমন NaH, CaH₂) বানালে ধাতু +1/+2 হয়, তাই বাধ্য হয়ে H হয় −1!",
    stageCaption: "সাধারণ যৌগে H = +1 · ব্যতিক্রম NaH/CaH₂-এ H = −1!",
  },
  {
    id: 6,
    tag: "নিয়ম ৭ · অক্সিজেন (৩টি ব্যতিক্রমসহ)",
    title: "অক্সিজেন (O) সাধারণত −2 — তবে ৩টি বিশেষ যৌগে মান বদলে যায়!",
    body: "বেশির ভাগ যৌগেই (H₂O, CO₂, CaO) O = −2। কিন্তু ৩টি ব্যতিক্রম পরীক্ষায় খুব আসে: পারঅক্সাইডে (H₂O₂, Na₂O₂) O = −1; সুপারঅক্সাইডে (KO₂) O = −½; এবং ফ্লোরিনের সাথে OF₂-এ F বেশি শক্তিশালী হওয়ায় O = +2!",
    stageCaption: "O = −2 (স্বাভাবিক) · H₂O₂: −1 · KO₂: −½ · OF₂: +2!",
  },
];

export function OxidationRulesScrollStory() {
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
      gsap.fromTo(
        ".oxr-scene",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" }
      );
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      {/* Left column: scrolling step cards */}
      <div className="order-2 space-y-4 md:order-1 md:space-y-10 md:py-6">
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
                stepRefs.current[idx]?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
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
                <span
                  className={cn(
                    "text-[11px] font-bold transition-colors",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {item.tag}
                </span>
              </div>

              <div className="text-[15px] font-bold leading-snug text-foreground sm:text-base">
                {item.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-[13.5px] leading-relaxed sm:text-sm",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP stage */}
      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · ৭টি নিয়ম · নিয়ম {toBanglaDigits(activeStep + 1)} / ৭
              </div>
              <div className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">
                {step.title}
              </div>
            </div>

            <div className="flex items-center gap-1">
              {STEPS.map((dot, idx) => (
                <button
                  key={dot.id}
                  type="button"
                  aria-label={`নিয়ম ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/45"
                        : "w-2 bg-border-strong"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="mx-auto block w-full max-h-[210px] sm:max-h-none"
              role="img"
              aria-label={`জারণ সংখ্যা নির্ণয়ের নিয়ম ${toBanglaDigits(activeStep + 1)}`}
            >
              {/* Rule 1: Free elements = 0 */}
              {activeStep === 0 && (
                <g className="oxr-scene">
                  <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">
                    নিয়ম ১ · মুক্ত মৌল বা সমমৌলিক অণু = 0
                  </text>

                  {[
                    { sym: "Na", x: 64 },
                    { sym: "Fe", x: 148 },
                    { sym: "H₂", x: 232 },
                    { sym: "O₂", x: 316 },
                    { sym: "Cl₂", x: 400 },
                  ].map((item) => (
                    <g key={item.sym} transform={`translate(${item.x}, 98)`}>
                      <circle cx={0} cy={-44} r={14} fill="#064e3b" stroke="#34d399" strokeWidth={1.6} />
                      <text x={0} y={-39} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#6ee7b7">
                        0
                      </text>
                      <line x1={0} y1={-28} x2={0} y2={-18} stroke="#34d399" strokeWidth={1.4} strokeDasharray="2 2" />
                      <rect x={-30} y={-16} width={60} height={46} rx={12} fill="rgba(30,41,59,0.9)" stroke="#475569" strokeWidth={1.6} />
                      <text x={0} y={13} textAnchor="middle" fontSize="17" fontWeight="900" fill="#e2e8f0">
                        {item.sym}
                      </text>
                    </g>
                  ))}

                  {/* Tug-of-war callout for Cl₂ */}
                  <rect x={68} y={154} width={334} height={42} rx={10} fill="rgba(16,185,129,0.12)" stroke="#34d399" strokeWidth={1.2} />
                  <text x={235} y={172} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#a7f3d0">
                    Cl ← সমান শক্তি → Cl  (কেউ বেশি ইলেকট্রন টানে না!)
                  </text>
                  <text x={235} y={188} textAnchor="middle" fontSize="9.3" fill="#cbd5e1">
                    তাই একা পরমাণু হোক বা একই মৌলের অণু — জারণ সংখ্যা সবসময় 0!
                  </text>
                </g>
              )}

              {/* Rule 2: Neutral compound sum = 0 */}
              {activeStep === 1 && (
                <g className="oxr-scene">
                  <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">
                    নিয়ম ২ · নিরপেক্ষ যৌগে মোট যোগফল = 0
                  </text>

                  {/* H₂O Balance Beam */}
                  <polygon points="235,146 218,176 252,176" fill="#475569" />
                  <rect x={76} y={138} width={318} height={8} rx={4} fill="#64748b" />

                  {/* Left pan: 2 H */}
                  <rect x={92} y={76} width={114} height={54} rx={12} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.6} />
                  <text x={149} y={99} textAnchor="middle" fontSize="14" fontWeight="900" fill="#7dd3fc">
                    ২টি H (+1)
                  </text>
                  <text x={149} y={118} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#bae6fd">
                    মোট = +2
                  </text>

                  {/* Right pan: 1 O */}
                  <rect x={264} y={76} width={114} height={54} rx={12} fill="rgba(251,113,133,0.16)" stroke="#fb7185" strokeWidth={1.6} />
                  <text x={321} y={99} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fda4af">
                    ১টি O (−2)
                  </text>
                  <text x={321} y={118} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fecdd3">
                    মোট = −2
                  </text>

                  {/* Center sum badge */}
                  <rect x={98} y={182} width={274} height={28} rx={8} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.3} />
                  <text x={235} y={200} textAnchor="middle" fontSize="11" fontWeight="900" fill="#6ee7b7">
                    H₂O:  (+2) + (−2) = 0  (পাল্লা সমান!) ✓
                  </text>
                </g>
              )}

              {/* Rule 3: Monatomic ions = charge */}
              {activeStep === 2 && (
                <g className="oxr-scene">
                  <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">
                    নিয়ম ৩ · একপরমাণুক আয়নের জারণ সংখ্যা = তার চার্জ
                  </text>

                  {[
                    { sym: "Na⁺", ox: "+1", col: "#38bdf8", x: 56 },
                    { sym: "Mg²⁺", ox: "+2", col: "#60a5fa", x: 145 },
                    { sym: "Fe³⁺", ox: "+3", col: "#a78bfa", x: 235 },
                    { sym: "Cl⁻", ox: "−1", col: "#34d399", x: 325 },
                    { sym: "O²⁻", ox: "−2", col: "#fb7185", x: 414 },
                  ].map((item) => (
                    <g key={item.sym} transform={`translate(${item.x}, 102)`}>
                      <circle cx={0} cy={-10} r={28} fill="rgba(15,23,42,0.9)" stroke={item.col} strokeWidth={2.2} />
                      <text x={0} y={-4} textAnchor="middle" fontSize="15" fontWeight="900" fill={item.col}>
                        {item.sym}
                      </text>
                      <line x1={0} y1={22} x2={0} y2={38} stroke={item.col} strokeWidth={2} />
                      <polygon points={`0,44 -5,35 5,35`} fill={item.col} />
                      <rect x={-26} y={48} width={52} height={26} rx={8} fill="rgba(30,41,59,0.95)" stroke={item.col} strokeWidth={1.4} />
                      <text x={0} y={65} textAnchor="middle" fontSize="13" fontWeight="900" fill="#f8fafc">
                        {item.ox}
                      </text>
                    </g>
                  ))}

                  <text x={235} y={199} textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                    মাথায় যে চার্জ দেখা যাচ্ছে — চিহ্নসহ ঠিক সেটিই জারণ সংখ্যা!
                  </text>
                </g>
              )}

              {/* Rule 4: Polyatomic ions = net charge */}
              {activeStep === 3 && (
                <g className="oxr-scene">
                  <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">
                    নিয়ম ৪ · বহুপরমাণুক আয়নের যোগফল = মোট চার্জ
                  </text>

                  {/* SO₄²⁻ card */}
                  <rect x={28} y={50} width={196} height={118} rx={14} fill="rgba(251,113,133,0.1)" stroke="#fb7185" strokeWidth={1.6} />
                  <text x={126} y={80} textAnchor="middle" fontSize="22" fontWeight="900" fill="#fda4af">
                    SO₄²⁻
                  </text>
                  <rect x={76} y={92} width={100} height={22} rx={11} fill="#881337" />
                  <text x={126} y={107} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#fecdd3">
                    মোট চার্জ = −2
                  </text>
                  <text x={126} y={136} textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#f8fafc">
                    S + 4(O) = −2
                  </text>
                  <text x={126} y={154} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fda4af">
                    (ডান পাশে 0 নয়!)
                  </text>

                  {/* NH₄⁺ card */}
                  <rect x={246} y={50} width={196} height={118} rx={14} fill="rgba(56,189,248,0.1)" stroke="#38bdf8" strokeWidth={1.6} />
                  <text x={344} y={80} textAnchor="middle" fontSize="22" fontWeight="900" fill="#7dd3fc">
                    NH₄⁺
                  </text>
                  <rect x={294} y={92} width={100} height={22} rx={11} fill="#0c4a6e" />
                  <text x={344} y={107} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#bae6fd">
                    মোট চার্জ = +1
                  </text>
                  <text x={344} y={136} textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#f8fafc">
                    N + 4(H) = +1
                  </text>
                  <text x={344} y={154} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#7dd3fc">
                    (ডান পাশে 0 নয়!)
                  </text>

                  <rect x={68} y={180} width={334} height={26} rx={8} fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth={1.2} />
                  <text x={235} y={197} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde68a">
                    মাথায় চার্জ থাকলেই ডান পাশে সেই চার্জটিই বসাতে হবে!
                  </text>
                </g>
              )}

              {/* Rule 5: Fixed elements (Group 1, Group 2, F) */}
              {activeStep === 4 && (
                <g className="oxr-scene">
                  <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">
                    নিয়ম ৫ · যৌগে এই মৌলগুলোর মান কখনো বদলায় না!
                  </text>

                  {/* Group 1 */}
                  <rect x={24} y={50} width={132} height={122} rx={14} fill="rgba(167,139,250,0.12)" stroke="#a78bfa" strokeWidth={1.6} />
                  <text x={90} y={72} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ddd6fe">
                    গ্রুপ-১ (ক্ষার ধাতু)
                  </text>
                  <text x={90} y={102} textAnchor="middle" fontSize="15" fontWeight="900" fill="#f8fafc">
                    Li, Na, K
                  </text>
                  <rect x={54} y={120} width={72} height={32} rx={10} fill="#4c1d95" stroke="#c4b5fd" strokeWidth={1.3} />
                  <text x={90} y={141} textAnchor="middle" fontSize="16" fontWeight="900" fill="#ede9fe">
                    +1
                  </text>

                  {/* Group 2 */}
                  <rect x={169} y={50} width={132} height={122} rx={14} fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth={1.6} />
                  <text x={235} y={72} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#bae6fd">
                    গ্রুপ-২ (মৃৎক্ষার)
                  </text>
                  <text x={235} y={102} textAnchor="middle" fontSize="15" fontWeight="900" fill="#f8fafc">
                    Be, Mg, Ca
                  </text>
                  <rect x={199} y={120} width={72} height={32} rx={10} fill="#0c4a6e" stroke="#7dd3fc" strokeWidth={1.3} />
                  <text x={235} y={141} textAnchor="middle" fontSize="16" fontWeight="900" fill="#e0f2fe">
                    +2
                  </text>

                  {/* Fluorine */}
                  <rect x={314} y={50} width={132} height={122} rx={14} fill="rgba(52,211,153,0.12)" stroke="#34d399" strokeWidth={1.6} />
                  <text x={380} y={72} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#a7f3d0">
                    ফ্লোরিন (সেরা টান!)
                  </text>
                  <text x={380} y={102} textAnchor="middle" fontSize="22" fontWeight="900" fill="#f8fafc">
                    F
                  </text>
                  <rect x={344} y={120} width={72} height={32} rx={10} fill="#064e3b" stroke="#6ee7b7" strokeWidth={1.3} />
                  <text x={380} y={141} textAnchor="middle" fontSize="16" fontWeight="900" fill="#d1fae5">
                    −1
                  </text>

                  <text x={235} y={197} textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                    যেকোনো যৌগে এই মানগুলো সরাসরি বসিয়ে দিতে পারবে!
                  </text>
                </g>
              )}

              {/* Rule 6: Hydrogen (+1 vs -1 exception) */}
              {activeStep === 5 && (
                <g className="oxr-scene">
                  <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">
                    নিয়ম ৬ · হাইড্রোজেন (H): সাধারণত +1, ব্যতিক্রমে −1
                  </text>

                  {/* Normal */}
                  <rect x={28} y={50} width={196} height={122} rx={14} fill="rgba(16,185,129,0.12)" stroke="#34d399" strokeWidth={1.8} />
                  <text x={126} y={72} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6ee7b7">
                    সাধারণ যৌগ (অধাতুর সাথে)
                  </text>
                  <text x={126} y={102} textAnchor="middle" fontSize="14" fontWeight="800" fill="#f1f5f9">
                    HCl · H₂O · NH₃
                  </text>
                  <rect x={76} y={118} width={100} height={34} rx={10} fill="#064e3b" stroke="#34d399" strokeWidth={1.3} />
                  <text x={126} y={140} textAnchor="middle" fontSize="15" fontWeight="900" fill="#6ee7b7">
                    H = +1
                  </text>

                  {/* Exception */}
                  <rect x={246} y={50} width={196} height={122} rx={14} fill="rgba(251,191,36,0.12)" stroke="#fbbf24" strokeWidth={1.8} />
                  <text x={344} y={72} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fde68a">
                    ব্যতিক্রম! (ধাতব হাইড্রাইড)
                  </text>
                  <text x={344} y={102} textAnchor="middle" fontSize="14" fontWeight="800" fill="#f1f5f9">
                    NaH · CaH₂
                  </text>
                  <rect x={294} y={118} width={100} height={34} rx={10} fill="#78350f" stroke="#fbbf24" strokeWidth={1.3} />
                  <text x={344} y={140} textAnchor="middle" fontSize="15" fontWeight="900" fill="#fef08a">
                    H = −1
                  </text>

                  <text x={235} y={197} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#cbd5e1">
                    Na⁺ ধাতু +1 হওয়ায় NaH যৌগে নিরপেক্ষ রাখতে H হয় −1!
                  </text>
                </g>
              )}

              {/* Rule 7: Oxygen (-2 vs 3 exceptions) */}
              {activeStep === 6 && (
                <g className="oxr-scene">
                  <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">
                    নিয়ম ৭ · অক্সিজেন (O): সাধারণত −2 + ৩টি ব্যতিক্রম!
                  </text>

                  {/* Normal bar across top */}
                  <rect x={36} y={42} width={398} height={48} rx={12} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.8} />
                  <text x={175} y={71} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#f1f5f9">
                    সাধারণ যৌগ: H₂O · CO₂ · CaO
                  </text>
                  <rect x={324} y={51} width={92} height={30} rx={9} fill="#064e3b" stroke="#34d399" strokeWidth={1.3} />
                  <text x={370} y={71} textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#6ee7b7">
                    O = −2
                  </text>

                  {/* Exception 1: Peroxide */}
                  <rect x={24} y={108} width={132} height={84} rx={12} fill="rgba(251,191,36,0.12)" stroke="#fbbf24" strokeWidth={1.5} />
                  <text x={90} y={128} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#fde68a">
                    পারঅক্সাইড
                  </text>
                  <text x={90} y={150} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#f8fafc">
                    H₂O₂, Na₂O₂
                  </text>
                  <text x={90} y={176} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fde047">
                    O = −1
                  </text>

                  {/* Exception 2: Superoxide */}
                  <rect x={169} y={108} width={132} height={84} rx={12} fill="rgba(249,115,22,0.12)" stroke="#fb923c" strokeWidth={1.5} />
                  <text x={235} y={128} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#fdba74">
                    সুপারঅক্সাইড
                  </text>
                  <text x={235} y={150} textAnchor="middle" fontSize="14" fontWeight="900" fill="#f8fafc">
                    KO₂
                  </text>
                  <text x={235} y={176} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fb923c">
                    O = −½
                  </text>

                  {/* Exception 3: OF₂ */}
                  <rect x={314} y={108} width={132} height={84} rx={12} fill="rgba(251,113,133,0.12)" stroke="#fb7185" strokeWidth={1.5} />
                  <text x={380} y={128} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#fda4af">
                    F বেশি শক্তিশালী!
                  </text>
                  <text x={380} y={150} textAnchor="middle" fontSize="14" fontWeight="900" fill="#f8fafc">
                    OF₂
                  </text>
                  <text x={380} y={176} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fda4af">
                    O = +2
                  </text>

                  <text x={235} y={210} textAnchor="middle" fontSize="9.4" fontWeight="700" fill="#cbd5e1">
                    এই ৩টি ব্যতিক্রম মনে রাখলেই SSC পরীক্ষায় আর ভুল হবে না!
                  </text>
                </g>
              )}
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
