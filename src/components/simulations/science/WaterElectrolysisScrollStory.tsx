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
    tag: "ধাপ ১ · বিশুদ্ধ পানি ও সামান্য H₂SO₄ যোগ",
    title: "বিশুদ্ধ পানি প্রায় তড়িৎ অপরিবাহী — তাই সামান্য H₂SO₄ মেশানো হয়!",
    body: "বিশুদ্ধ পানি (H₂O) একটি সমযোজী যৌগ। এতে অতি সামান্য অণু ভাঙে (H₂O ⇌ H⁺ + OH⁻; মাত্র 10⁻⁷ M আয়ন!) — ফলে বিশুদ্ধ পানিতে বিদ্যুৎ প্রায় চলেই না! তাই এর পরিবাহিতা বাড়াতে কয়েক ফোঁটা লঘু H₂SO₄ মেশানো হয় (H₂SO₄ → 2H⁺ + SO₄²⁻)। এখন দ্রবণে প্রচুর H⁺ এবং সামান্য OH⁻ ও SO₄²⁻ আয়ন আছে!",
    stageCaption: "H₂O ⇌ H⁺ + OH⁻  ·  H₂SO₄ → 2H⁺ + SO₄²⁻ (এসিড কেবল বিদ্যুৎ চলাচলে সাহায্য করে!)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · হফম্যান ভোল্টামিটার ও বিপরীত আকর্ষণ",
    title: "ব্যাটারি চালু করলে H⁺ যায় ক্যাথোডে (−), আর OH⁻ ও SO₄²⁻ যায় অ্যানোডে (+)!",
    body: "হফম্যান ভোল্টামিটারের দুই পাশের নলে দুটি নিষ্ক্রিয় প্ল্যাটিনাম (Pt) তড়িৎদ্বার লাগিয়ে DC ব্যাটারিতে যুক্ত করা হয়। সুইচ অন করতেই একমাত্র ক্যাটায়ন H⁺ ঋণাত্মক ক্যাথোডের (−) দিকে ছোটে। অন্যদিকে ধনাত্মক অ্যানোডের (+) দিকে একসাথে দুটি অ্যানায়ন — OH⁻ এবং SO₄²⁻ — ছুটে যায়!",
    stageCaption: "ক্যাথোড (−): কেবল H⁺  ·  অ্যানোড (+): OH⁻ বনাম SO₄²⁻ (প্রতিযোগিতা!)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · অ্যানোডে (+) জারণ বিক্রিয়া",
    title: "SO₄²⁻-কে হারিয়ে OH⁻ আগে জারিত হয় — বেরোয় O₂ গ্যাস!",
    body: "অ্যানায়নের তড়িৎ রাসায়নিক সারিতে OH⁻, SO₄²⁻-এর অনেক নিচে অবস্থান করে (এবং SO₄²⁻ অত্যন্ত স্থিতিশীল)। তাই অ্যানোডে কেবল OH⁻ আয়নই ইলেকট্রন ছেড়ে জারিত হয়: 4OH⁻ → 2H₂O(l) + O₂(g)↑ + 4e⁻! ফলে অ্যানোড নলের ওপর অক্সিজেন (O₂) গ্যাস জমা হতে থাকে।",
    stageCaption: "অ্যানোড (+) জারণ: 4OH⁻ → 2H₂O + O₂(g)↑ + 4e⁻ (১ ভাগ O₂ গ্যাস!)।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · ক্যাথোডে (−) বিজারণ বিক্রিয়া",
    title: "তার বেয়ে আসা 4e⁻ নিয়ে H⁺ পরিণত হয় H₂ গ্যাসে!",
    body: "অ্যানোডে ছাড়া ৪টি ইলেকট্রন (4e⁻) বাইরের তার বেয়ে ব্যাটারির মাধ্যমে ক্যাথোডে পৌঁছায়। সেখানে ৪টি H⁺ আয়ন ওই 4e⁻ গ্রহণ করে বিজারিত হয়: 4H⁺ + 4e⁻ → 2H₂(g)↑! ফলে ক্যাথোড নলের ওপর রঙহীন হাইড্রোজেন (H₂) গ্যাস বুদ্বুদ আকারে দ্রুত জমতে থাকে।",
    stageCaption: "ক্যাথোড (−) বিজারণ: 4H⁺ + 4e⁻ → 2H₂(g)↑ (২ ভাগ H₂ গ্যাস!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · গ্যাসের আয়তনের অনুপাত কেন ২ : ১?",
    title: "প্রতি ১টি O₂ অণুর বদলে তৈরি হয় ঠিক ২টি H₂ অণু!",
    body: "একই সাথে চলা দুটি অর্ধ-বিক্রিয়ার দিকে তাকাও — অ্যানোডে 4e⁻ ছাড়লে মাত্র 1 মোল O₂ তৈরি হয়, কিন্তু ঠিক ওই 4e⁻ ক্যাথোডে গ্রহণ করলে 2 মোল H₂ তৈরি হয়! অ্যাভোগাড্রোর সূত্র অনুযায়ী একই তাপমাত্রা ও চাপে গ্যাসের আয়তন মোল সংখ্যার সমানুপাতিক — তাই H₂-এর আয়তন সবসময় O₂-এর ঠিক দ্বিগুণ (2 : 1)!",
    stageCaption: "STP-তে 4 mol e⁻ গেলে: H₂ = 44.8 L (2 mol)  ·  O₂ = 22.4 L (1 mol) → অনুপাত 2 : 1!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · পূর্ণ বিক্রিয়া ও H₂SO₄ অপরিবর্তিত!",
    title: "2H₂O(l) → 2H₂(g)↑ + O₂(g)↑ (পানিই ভাঙে, এসিড খরচ হয় না!)",
    body: "অ্যানোডে পাওয়া 4OH⁻ → 2H₂O + O₂ + 4e⁻ এবং ক্যাথোডে পাওয়া 4H⁺ + 4e⁻ → 2H₂ যোগ করলে বামে পাই 4H⁺ + 4OH⁻ (= 4H₂O)। ডানের 2H₂O বাদ দিলে থাকে: 2H₂O(l) → 2H₂(g)↑ + O₂(g)↑! আর SO₄²⁻ দ্রবণেই অক্ষত থেকে যায় — তাই আসলে কেবল পানিরই বিয়োজন ঘটে!",
    stageCaption: "পূর্ণ সমীকরণ: 2H₂O(l) → 2H₂(g)↑ + O₂(g)↑ · H₂SO₄ অপরিবর্তিত ✓",
  },
];

export function WaterElectrolysisScrollStory() {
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
      if (activeStep === 0) {
        gsap.set(".we-oh, .we-so4, .we-h", { x: 0, y: 0 });
        gsap.to(".we-h", { y: -4, duration: 1.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
      } else if (activeStep === 1) {
        gsap.to(".we-oh", { x: -42, y: -6, duration: 0.75, ease: "power2.out" });
        gsap.to(".we-so4", { x: -24, y: 8, duration: 0.85, ease: "power2.out" });
        gsap.to(".we-h", { x: 52, y: -4, duration: 0.75, ease: "power2.out" });
      } else if (activeStep >= 2) {
        gsap.to(".we-oh", { x: -50, y: -10, duration: 0.6 });
        gsap.to(".we-so4", { x: -10, y: 12, duration: 0.6 });
        gsap.to(".we-h", { x: 58, y: -6, duration: 0.6 });
      }

      if (activeStep >= 2) {
        gsap.fromTo(
          ".we-o2-b",
          { attr: { cy: 132 }, opacity: 0.9 },
          { attr: { cy: 62 }, opacity: 0, duration: 1.45, repeat: -1, ease: "power1.out" }
        );
      } else {
        gsap.set(".we-o2-b", { opacity: 0 });
      }

      if (activeStep >= 3) {
        gsap.fromTo(
          ".we-h2-b1",
          { attr: { cy: 132 }, opacity: 0.95 },
          { attr: { cy: 52 }, opacity: 0, duration: 1.0, repeat: -1, ease: "power1.out" }
        );
        gsap.fromTo(
          ".we-h2-b2",
          { attr: { cy: 142 }, opacity: 0.95 },
          { attr: { cy: 56 }, opacity: 0, duration: 1.2, delay: 0.35, repeat: -1, ease: "power1.out" }
        );
        gsap.fromTo(
          ".we-e-wire",
          { x: -120, opacity: 1 },
          { x: 120, opacity: 1, duration: 1.05, repeat: -1, ease: "none" }
        );
      } else {
        gsap.set(".we-h2-b1, .we-h2-b2, .we-e-wire", { opacity: 0 });
      }

      // Gas column heights (2:1 visual ratio in Hoffmann tubes!)
      const o2Height = activeStep >= 4 ? 30 : activeStep >= 2 ? 18 : 2;
      const h2Height = activeStep >= 4 ? 60 : activeStep >= 3 ? 36 : 2;
      gsap.to(".we-o2-gas", { attr: { height: o2Height }, duration: 0.65, ease: "power2.out" });
      gsap.to(".we-h2-gas", { attr: { height: h2Height }, duration: 0.65, ease: "power2.out" });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];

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
                    : "border-border border-l-border bg-surface hover:border-accent/30"
              )}
            >
              <div className="mb-1.5 flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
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
                    "text-xs font-semibold tracking-wide",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {item.tag}
                </span>
              </div>
              <div className="text-sm font-bold leading-snug text-foreground sm:text-base">
                {item.title}
              </div>
              <div
                className={cn(
                  "mt-1.5 text-xs leading-relaxed sm:text-sm",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold tracking-wider text-accent uppercase sm:text-[11px]">
                GSAP অ্যানিমেশন · পানির তড়িৎ বিশ্লেষণ · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
              </div>
              <div className="truncate text-xs font-bold text-foreground sm:text-sm">
                {step.title}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {STEPS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep ? "w-5 bg-accent" : "w-2 bg-border hover:bg-accent/50"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="হফম্যান ভোল্টামিটারে বিশুদ্ধ পানির তড়িৎ বিশ্লেষণ">
              {/* Hoffmann Voltameter tubes */}
              {/* Connecting bottom bridge */}
              <rect x="115" y="140" width="240" height="24" rx="6" fill="#0284c7" fillOpacity="0.28" stroke="#64748b" strokeWidth="1.5" />

              {/* Left tube (Anode - O2) */}
              <rect x="115" y="38" width="52" height="126" rx="8" fill="#0284c7" fillOpacity="0.28" stroke="#94a3b8" strokeWidth="1.8" />
              {/* O2 gas pocket at top */}
              <rect className="we-o2-gas" x="117" y="40" width="48" height="2" rx="5" fill="#fb7185" fillOpacity="0.32" stroke="#fda4af" strokeWidth="0.9" />

              {/* Right tube (Cathode - H2) */}
              <rect x="303" y="38" width="52" height="126" rx="8" fill="#0284c7" fillOpacity="0.28" stroke="#94a3b8" strokeWidth="1.8" />
              {/* H2 gas pocket at top (2x taller!) */}
              <rect className="we-h2-gas" x="305" y="40" width="48" height="2" rx="5" fill="#e2e8f0" fillOpacity="0.35" stroke="#f8fafc" strokeWidth="0.9" />

              {/* Center funnel reservoir */}
              <rect x="225" y="54" width="20" height="88" fill="#0284c7" fillOpacity="0.22" stroke="#64748b" strokeWidth="1.3" />
              <polygon points="212,34 258,34 245,56 225,56" fill="#0284c7" fillOpacity="0.25" stroke="#94a3b8" strokeWidth="1.3" />
              <text x="235" y="25" textAnchor="middle" fill="#bae6fd" fontSize="9.2" fontWeight="600">
                H₂O + সামান্য H₂SO₄
              </text>

              {/* Pt Electrodes */}
              <rect x="137" y="128" width="8" height="32" rx="2" fill="#e2e8f0" stroke="#f87171" strokeWidth="1.5" />
              <rect x="325" y="128" width="8" height="32" rx="2" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="1.5" />

              {/* Bottom wires & Battery */}
              <path d="M141 164 L141 190 L206 190" fill="none" stroke="#fbbf24" strokeWidth="2" />
              <path d="M329 164 L329 190 L264 190" fill="none" stroke="#fbbf24" strokeWidth="2" />
              <rect x="206" y="177" width="58" height="26" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.4" />
              <line x1="226" y1="182" x2="226" y2="198" stroke="#ef4444" strokeWidth="2.4" />
              <line x1="244" y1="186" x2="244" y2="194" stroke="#38bdf8" strokeWidth="3" />
              <text x="216" y="194" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">+</text>
              <text x="254" y="194" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700">−</text>

              {/* Moving e- along bottom wire */}
              <circle className="we-e-wire" cx="235" cy="190" r="4" fill="#fde047" opacity={0} />

              {/* Gas bubbles */}
              <circle className="we-o2-b" cx="141" cy="132" r="4.5" fill="#fda4af" opacity={0} />
              <circle className="we-h2-b1" cx="324" cy="132" r="4.5" fill="#f8fafc" opacity={0} />
              <circle className="we-h2-b2" cx="334" cy="142" r="3.8" fill="#e2e8f0" opacity={0} />

              {/* Ions in bridge */}
              <g className="we-oh">
                <circle cx="195" cy="152" r="9.5" fill="#581c87" stroke="#c084fc" strokeWidth="1.3" />
                <text x="195" y="155" textAnchor="middle" fill="#f3e8ff" fontSize="7.4" fontWeight="700">OH⁻</text>
              </g>
              <g className="we-so4">
                <circle cx="218" cy="152" r="9.5" fill="#78350f" stroke="#fbbf24" strokeWidth="1.3" />
                <text x="218" y="154.8" textAnchor="middle" fill="#fef3c7" fontSize="6.4" fontWeight="700">SO₄²⁻</text>
              </g>
              <g className="we-h">
                <circle cx="262" cy="152" r="9.5" fill="#0c4a6e" stroke="#f8fafc" strokeWidth="1.3" />
                <text x="262" y="155.3" textAnchor="middle" fill="#f8fafc" fontSize="8.2" fontWeight="700">H⁺</text>
              </g>

              {/* Electrode side labels */}
              <text x="58" y="96" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700">অ্যানোড (+)</text>
              <text x="58" y="110" textAnchor="middle" fill="#fecdd3" fontSize="8.8">১ ভাগ O₂(g)↑</text>
              {activeStep >= 2 && (
                <text x="58" y="126" textAnchor="middle" fill="#fde047" fontSize="7.8">4OH⁻→2H₂O+O₂+4e⁻</text>
              )}

              <text x="412" y="96" textAnchor="middle" fill="#f8fafc" fontSize="9.8" fontWeight="700">ক্যাথোড (−)</text>
              <text x="412" y="110" textAnchor="middle" fill="#bae6fd" fontSize="8.8">২ ভাগ H₂(g)↑</text>
              {activeStep >= 3 && (
                <text x="412" y="126" textAnchor="middle" fill="#fde047" fontSize="7.8">4H⁺+4e⁻→2H₂</text>
              )}

              {/* Volume ratio badges */}
              {activeStep >= 4 && (
                <g>
                  <rect x="116" y="42" width="50" height="22" rx="4" fill="#881337" fillOpacity="0.9" />
                  <text x="141" y="56.5" textAnchor="middle" fill="#ffe4e6" fontSize="9.5" fontWeight="700">1 : O₂</text>
                  <rect x="304" y="56" width="50" height="24" rx="4" fill="#0f172a" fillOpacity="0.9" stroke="#e2e8f0" strokeWidth="0.9" />
                  <text x="329" y="71.5" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700">2 : H₂</text>
                </g>
              )}

              {/* Top tube labels */}
              <text x="141" y="31" textAnchor="middle" fill="#fda4af" fontSize="9.2" fontWeight="700">O₂ নল (Pt +)</text>
              <text x="329" y="31" textAnchor="middle" fill="#e2e8f0" fontSize="9.2" fontWeight="700">H₂ নল (Pt −)</text>

              {/* Volume comparison bar indicator at step 5 */}
              <text x="235" y="214" textAnchor="middle" fill="#94a3b8" fontSize="8.6">
                হফম্যান ভোল্টামিটার · নিষ্ক্রিয় প্লাটিনাম (Pt) তড়িৎদ্বার
              </text>
            </svg>
          </div>

          <div className="mt-2.5 hidden rounded-xl bg-surface-muted px-3 py-2 text-xs text-muted sm:block">
            {step.stageCaption}
          </div>
        </div>
      </div>
    </div>
  );
}
