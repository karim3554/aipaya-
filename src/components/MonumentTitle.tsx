"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

interface MonumentTitleProps {
  text: string;
  className?: string;
  style?: CSSProperties;
  trigger?: "load" | "scroll";
  icon?: ReactNode;
}

export function MonumentTitle({
  text,
  className = "",
  style,
  trigger = "scroll",
  icon,
}: MonumentTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let cancelled = false;
    let split: SplitText | null = null;
    let ctx: gsap.Context | null = null;

    const runAnimation = () => {
      if (cancelled || !textRef.current || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const alreadyInView = rect.top <= window.innerHeight * 0.94;

      ctx = gsap.context(() => {
        // Animate by words (never fading titles to 0) so headings stay crisp and never look pale
        split = SplitText.create(textRef.current!, {
          type: "words",
          aria: "auto",
        });

        const targets = split.words;
        if (!targets || targets.length === 0) return;

        const staggerEach = Math.min(0.026, 0.14 / Math.max(targets.length, 1));

        gsap.fromTo(
          targets,
          { y: 10, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            ease: "power3.out",
            stagger: { each: staggerEach, from: "start" },
            clearProps: "transform,opacity",
            ...(trigger === "scroll" && !alreadyInView
              ? {
                  scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 98%",
                    once: true,
                  },
                }
              : { delay: 0 }),
          }
        );
      }, containerRef);
    };

    runAnimation();

    return () => {
      cancelled = true;
      ctx?.revert();
      split?.revert();
    };
  }, [text, trigger]);

  return (
    <div
      ref={containerRef}
      style={style}
      aria-label={text}
      className={`monument-heading ${icon ? "flex items-center gap-2.5 sm:gap-3" : ""} ${className}`}
    >
      {icon}
      <span ref={textRef} className="inline-block max-w-full">
        {text}
      </span>
    </div>
  );
}
