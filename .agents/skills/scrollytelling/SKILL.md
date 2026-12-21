---
name: scrollytelling
description: >-
  Builds side-by-side sticky GSAP scrollytelling components for Bangla SSC/HSC
  science MDX blog lessons in this project (left column scrolling step cards
  where only the step badge/border changes color on scroll while text stays
  crisp black/foreground, right column sticky SVG+GSAP animation synced to the
  active step). Use this skill whenever the user asks to convert a blog section
  or explanation into a step-by-step scroll-synced animation.
---

# Scrollytelling Builder (`বিজ্ঞান নোটস`)

Creates a **Side-by-Side Sticky Scrollytelling** React component synced to scroll position and embeds it inside an MDX lesson section.

## Reference Implementations

Follow the established style and patterns of these existing components:

- `src/components/simulations/science/PhotonScrollStory.tsx` — multi-scene story (5 steps)
- `src/components/simulations/science/LightSpectrumScrollStory.tsx` — multi-scene concept breakdown (7 steps)
- `src/components/simulations/science/LawsOfReflectionScrollStory.tsx` — single interactive diagram highlighting each quantity on scroll + angle slider & controls (7 steps)
- `src/components/simulations/science/MirrorMakingScrollStory.tsx` — step-by-step process construction with animated brush/layer sweeps (5 steps)
- `src/components/simulations/science/ImageFormationScrollStory.tsx` — progressive ray-diagram construction with exact reflection math & sliders (4 steps)

## Workflow

1. **Read the target MDX section (and any existing lab component it uses):**
   - Preserve every core concept, Bangla analogy, formula, English term, and exam warning from the original text.
   - Break the explanation into clear, bite-sized steps (typically 4–7 steps).
   - Keep all other sections of the `.mdx` file untouched.

2. **Create the client component under `src/components/simulations/science/<Name>ScrollStory.tsx`:**
   - Start with `"use client";`, import `gsap` and `useGSAP` (`gsap.registerPlugin(useGSAP);`), and use `cn` / `toBanglaDigits` from `@/lib/utils`.
   - **Layout container (IMPORTANT — `flex-col` on mobile so `sticky` travels across ALL steps!):**
     ```tsx
     <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
     ```
     Never use single-column CSS `grid` on mobile for sticky scrollytelling: a sticky grid item cannot leave its own row, whereas inside `flex flex-col` it sticks across the entire step list.
   - **Left column (scrolling step cards):** `order-2 space-y-4 md:order-1 md:space-y-12 md:py-6`.
     - Render each step as a `<button type="button">` card with `border border-l-4` so clicking jumps smoothly to that step (`scrollIntoView({ behavior: "smooth", block: "center" })`).
     - Use `<div>` instead of raw `<h2>`/`<h3>`/`<p>` inside cards so `.article-prose` margins/borders from `globals.css` do not leak in.
     - **Scroll highlight states (keep text crisp black/foreground — highlight only step badge & border):**
       - Title and body text **always stay `text-foreground`** (body `text-foreground/85` when inactive). Do **not** turn title or body text blue on scroll!
       - Upcoming (`idx > activeStep`): `border-border border-l-border bg-surface`, badge `bg-surface-muted text-muted`, tag `text-subtle`.
       - Active (`idx === activeStep`): `border-accent/40 border-l-accent bg-accent/8 shadow-xs`, badge `bg-accent text-white`, tag `text-accent`.
       - Passed (`idx < activeStep`): `border-accent/25 border-l-accent/60 bg-surface`, badge `bg-accent/15 text-accent`, tag `text-accent`.
   - **Right column (sticky GSAP animation stage):** `order-1 story-stage-sticky md:order-2`.
     - White/dark-slate bordered card (`p-2.5 sm:p-4 md:p-5`) containing:
       - Header: uppercase badge (`GSAP অ্যানিমেশন · ... · ধাপ X`), active step title, and clickable dot progress indicators.
       - Optional interactive controls (e.g., sliders, presets, Play/Pause/Replay, speed buttons, or `সবগুলো দেখাও` toggle) when adapting an interactive physics lab.
       - Dark SVG stage (`bg-slate-950 p-1.5 sm:p-3 md:p-4`) with responsive `viewBox="0 0 470 218"` (or `220`) and crisp Bangla labels.
       - Keep secondary caption/note boxes `hidden sm:block` and verbose Play/Pause/Speed bars `hidden sm:flex` so the mobile sticky stage stays compact (~200px tall) and leaves plenty of reading space below.
     - Note: `.story-stage-sticky` in `src/app/globals.css` sits flush under the mobile navbar (`top: 3.5rem` on `<640px`, `top: 4rem` on `640px–767px`), caps SVG height on portrait phones, and restores `top: 6rem` sticky on desktop (`>=768px`).
   - **Scroll sync hook:**
     - Attach `scroll` and `resize` listeners throttled via `window.requestAnimationFrame`.
     - Pick the step card whose vertical center is closest to `focalY = window.innerHeight * (isDesktop ? 0.46 : 0.68)` (where `isDesktop = window.innerWidth >= 768`).
     - Do **not** short-circuit with `prefers-reduced-motion: reduce`, since scroll-linked step switching and color changes are core requested behavior.
   - **GSAP animation scope:**
     - Scope `useGSAP` to `stageRef` with `dependencies: [activeStep, ...]` and `revertOnUpdate: true` so switching steps cleanly kills old animations.
     - **SVG alignment rule:** Never animate `scale` with pixel `transformOrigin` (`"${x}px ${y}px"`) on SVG `<g>` elements that must align with rays, focal points, or intersections—animate `opacity` only (or use explicit SVG coordinates / `svgOrigin`) so alignment stays pixel-accurate across all screen widths and slider positions.
     - Verify geometric endpoints mathematically (e.g., `∠i = ∠r`, rays originating/meeting at exact flame/object centers, entering inside eye outlines).

3. **Register the component in both places:**
   - `src/components/simulations/DynamicSimulations.tsx`: export with `dynamic(() => import(...).then((m) => m.<Name>), { ssr: false, loading: () => <LabSkeleton label="..." /> })`.
   - `src/components/mdx/MDXComponents.tsx`: add `<Name>` to both the import list and the `mdxComponents` object.

4. **Update the target `.mdx` file:**
   - Replace the target section's static step text / standalone lab with a short 1-line Bangla prompt and `<<Name>ScrollStory />`.
   - Do not modify unrelated sections or site layout unless asked.

5. **Verify:**
   - Run:
     ```powershell
     npx tsc --noEmit; if ($?) { npx eslint "src/components/simulations/science/<Name>ScrollStory.tsx" "src/components/simulations/DynamicSimulations.tsx" "src/components/mdx/MDXComponents.tsx" }
     ```
   - Do **not** run `next build` while `next dev` is actively serving the workspace `.next` directory.
   - Tell the user to hard-refresh (`Ctrl + F5`) the blog page in the browser since `next dev` reads `.mdx` files via `fs.readFileSync`.
