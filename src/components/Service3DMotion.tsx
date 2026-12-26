"use client";

import { useEffect, useRef, type ReactNode } from "react";

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

/**
 * Scroll-linked 3D perspective stage modeled on the reference's `ch-photo` / `ch-frame` tilt:
 * - Applies subtle, silky lerp-smoothed rotateY (-5.5deg -> +5.5deg) and rotateX (+3deg -> -3deg)
 *   as the user scrolls through the stage.
 * - Immediately flat and static when prefers-reduced-motion is enabled or on narrow touch screens.
 */
export function Tilt3DStage({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const frame = frameRef.current;
    if (!wrap || !frame || typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let curRY = -2.2;
    let curRX = 1.2;
    let pointerRY = 0;
    let pointerRX = 0;
    const onPointer = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      pointerRY = ((e.clientX / window.innerWidth) - 0.5) * 3.2;
      pointerRX = (0.5 - (e.clientY / window.innerHeight)) * 1.8;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const update = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw < 768) {
        curRY += (-1.4 - curRY) * 0.08;
        curRX += (0.8 - curRX) * 0.08;
        frame.style.transform = `rotateY(${curRY.toFixed(2)}deg) rotateX(${curRX.toFixed(2)}deg)`;
        rafId = window.requestAnimationFrame(update);
        return;
      }

      const r = wrap.getBoundingClientRect();
      if (r.bottom >= -120 && r.top <= vh + 120) {
        const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
        const targetRY = -4.6 + p * 7.2 + pointerRY;
        const targetRX = 2.4 - p * 3.4 + pointerRX;
        curRY += (targetRY - curRY) * 0.12;
        curRX += (targetRX - curRX) * 0.12;
        frame.style.transform = `rotateY(${curRY.toFixed(2)}deg) rotateX(${curRX.toFixed(2)}deg)`;
      }
      rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointer);
      if (frame) frame.style.transform = "";
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{ perspective: "1400px" }}
      className={`w-full ${className}`}
    >
      <div
        ref={frameRef}
        style={{ transformStyle: "preserve-3d" }}
        className="w-full will-change-transform motion-reduce:transform-none"
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Editorial statement whose words illuminate smoothly as you scroll through the band.
 */
export function ScrollLitStatement({
  kicker,
  lead,
  emphasis,
  sub,
  accentColor = "#2447F9",
}: {
  kicker: string;
  lead: string;
  emphasis: string;
  sub?: string;
  accentColor?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-lit-word]"));
    if (words.length === 0) return;

    let rafId = 0;
    const tick = () => {
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom >= -80 && r.top <= vh + 80) {
        const sp = clamp((vh * 0.88 - r.top) / (vh * 0.56), 0, 1);
        const litCount = Math.max(3, Math.ceil(sp * words.length));
        words.forEach((w, i) => {
          w.style.opacity = i < litCount ? "1" : "0.18";
        });
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const leadWords = lead.split(/\s+/).filter(Boolean);
  const emphasisWords = emphasis.split(/\s+/).filter(Boolean);

  return (
    <div ref={containerRef} className="mx-auto max-w-4xl py-6 text-left">
      <p
        style={{ color: accentColor }}
        className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold tracking-[0.14em] uppercase"
      >
        <span
          style={{ backgroundColor: accentColor }}
          className="h-1.5 w-1.5 rounded-full"
          aria-hidden="true"
        />
        {kicker}
      </p>
      <p className="mt-4 font-display text-[28px] font-bold leading-[1.14] tracking-[-0.032em] text-[#0C1220] sm:text-[40px] lg:text-[48px]">
        {leadWords.map((word, idx) => (
          <span
            key={`l-${idx}`}
            data-lit-word
            className="transition-opacity duration-200 motion-reduce:opacity-100"
          >
            {word}{" "}
          </span>
        ))}
        <em
          style={{
            color: accentColor,
            fontFamily: "var(--font-newsreader), Georgia, serif",
          }}
          className="font-normal italic tracking-[-0.01em]"
        >
          {emphasisWords.map((word, idx) => (
            <span
              key={`e-${idx}`}
              data-lit-word
              className="transition-opacity duration-200 motion-reduce:opacity-100"
            >
              {word}{" "}
            </span>
          ))}
        </em>
      </p>
      {sub && (
        <p className="mt-5 max-w-[58ch] text-[16.5px] leading-[1.65] text-[#363D4E] sm:text-[18px]">
          {sub}
        </p>
      )}
    </div>
  );
}

export interface FanCardData {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  accent: string;
  bgClass: string;
  content: ReactNode;
}

/**
 * Sticky 3D Fan-Out Showcase modeled directly on the reference's `.fan` / `.fan-stage`:
 * - Three rich, code-built product interface cards fan smoothly open in 3D perspective
 *   (`perspective: 1600px`, `rotateY(±20deg)`, `rotateZ(∓3.2deg)`, `translateX(±56%)`) as you scroll.
 * - Falls back cleanly to a readable 3-card fan/grid on mobile and when reduced motion is preferred.
 */
export function Fan3DShowcase({
  kicker = "One service, three forms",
  headingLead = "Scroll — watch it",
  headingItalic = "open up",
  note,
  accentColor = "#2447F9",
  bgClass = "bg-[linear-gradient(155deg,#FAF8F3_0%,#F2F6FF_100%)]",
  cards,
}: {
  kicker?: string;
  headingLead?: string;
  headingItalic?: string;
  note: string;
  accentColor?: string;
  bgClass?: string;
  cards: FanCardData[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dirs = cards.map((_, i) => i - (cards.length - 1) / 2);
    let rafId = 0;
    let curE = reduced ? 1 : 0;

    const tick = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const r = sec.getBoundingClientRect();
      if (r.bottom >= -120 && r.top <= vh + 120) {
        const total = Math.max(1, sec.offsetHeight - vh);
        const rawP = clamp(-r.top / total, 0, 1);
        const targetE = reduced ? 1 : smoothstep(clamp(rawP / 0.72, 0, 1));
        curE += (targetE - curE) * (reduced ? 1 : 0.14);

        // Full-open geometry: step sized so every card sits beside the next
        // with a real gap — all cards/titles fully visible, never overlapped.
        const cardW = cardRefs.current[0]?.offsetWidth ?? 320;
        const gaps = Math.max(1, cards.length - 1);
        const fitStep = (Math.min(vw, 1500) - 40 - cardW) / gaps;
        const step = Math.max(0, Math.min(cardW * 1.06, fitStep));
        cardRefs.current.forEach((cardEl, idx) => {
          if (!cardEl) return;
          const dir = dirs[idx];
          const mobile = vw < 640;
          const x = (mobile ? dir * 16 : dir * step) * curE;
          const ry = dir * (cards.length > 3 ? -7 : -10) * curE;
          const rz = dir * (cards.length > 3 ? 1.2 : 1.6) * curE;
          const y = (mobile ? dir * 215 : Math.abs(dir) * (cards.length > 3 ? 17 : 26)) * curE + (1 - curE) * 14;
          const scale = (cards.length > 3 ? 0.94 : 0.92) + 0.06 * curE - Math.abs(dir) * 0.012 * curE;
          cardEl.style.transform = `translate(-50%, -50%) translateX(${x.toFixed(1)}px) translateY(${y.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        });
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [cards.length]);

  const zIndices = cards.map((_, i) => 40 - Math.abs(i - (cards.length - 1) / 2) * 4);

  return (
    <section
      ref={sectionRef}
      aria-label={kicker}
      className={`relative h-[165svh] min-h-[960px] w-full overflow-x-clip border-y border-[#111318]/10 ${bgClass}`}
    >
      <div className="sticky top-0 flex h-[100svh] min-h-[620px] flex-col items-center justify-between overflow-hidden px-4 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-12">
        <div className="text-center">
          <p
            style={{ color: accentColor }}
            className="font-mono text-[11.5px] font-semibold tracking-[0.16em] uppercase"
          >
            {kicker}
          </p>
          <h3 className="mt-2 font-display text-[30px] font-black leading-[1.04] tracking-[-0.036em] text-[#0C1220] sm:text-[46px] lg:text-[56px]">
            {headingLead}{" "}
            <em
              style={{
                color: accentColor,
                fontFamily: "var(--font-newsreader), Georgia, serif",
              }}
              className="font-normal italic tracking-[-0.01em]"
            >
              {headingItalic}
            </em>
          </h3>
        </div>

        {/* 3D Perspective Stage */}
        <div
          style={{ perspective: "1600px" }}
          className="relative my-auto h-[660px] w-full max-w-[1500px] sm:h-[400px] lg:h-[440px]"
        >
          {cards.map((card, idx) => (
            <div
              key={card.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              style={{
                zIndex: zIndices[idx],
                transform: "translate(-50%, -50%)",
                transformStyle: "preserve-3d",
              }}
              className={`absolute top-1/2 left-1/2 flex h-[205px] sm:h-[345px] ${cards.length > 3 ? "w-[185px] sm:w-[235px] lg:w-[272px]" : "w-[min(82vw,300px)] sm:w-[330px] lg:w-[390px]"} flex-col overflow-hidden rounded-[18px] border border-[#0C1220]/10 shadow-[0_32px_68px_-24px_rgba(12,24,56,0.26)] will-change-transform lg:h-[390px] ${card.bgClass}`}
            >
              <div className="relative flex flex-1 flex-col overflow-hidden">
                {card.content}
              </div>

              {/* Clean Glass Caption Pill */}
              <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[#0C1220]/8 bg-white/94 px-4 py-3 backdrop-blur-md">
                <div className="min-w-0">
                  <p className="truncate font-display text-[13.5px] font-bold text-[#0C1220] sm:text-[15px]">
                    {card.title}
                  </p>
                  <p className="truncate text-[11px] font-medium text-[#4A5060] sm:text-[12px]">
                    {card.subtitle}
                  </p>
                </div>
                <span
                  style={{ color: card.accent }}
                  className="shrink-0 rounded-full bg-[#111318]/[0.05] px-2.5 py-0.5 font-mono text-[9.5px] font-bold tracking-[0.08em] uppercase"
                >
                  {card.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="max-w-xl text-center text-[12.5px] font-medium text-[#363D4E]/80 sm:text-[13.5px]">
          {note}
        </p>
      </div>
    </section>
  );
}

