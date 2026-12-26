import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { SERVICES } from "@/data/services";

interface MarqueeProps {
  children: ReactNode;
  duration?: string;
  gap?: string;
  repeat?: number;
  className?: string;
}

/**
 * Lightweight Magic UI–inspired Marquee primitive:
 * seamless CSS keyframe loop, pause-on-hover, accessible duplicate tracks,
 * and full prefers-reduced-motion compliance.
 */
function Marquee({
  children,
  duration = "46s",
  gap = "2.5rem",
  repeat = 3,
  className = "",
}: MarqueeProps) {
  return (
    <div
      style={
        {
          "--marquee-duration": duration,
          "--marquee-gap": gap,
        } as CSSProperties
      }
      className={`magic-marquee-group flex w-full overflow-hidden [gap:var(--marquee-gap)] ${className}`}
    >
      {Array.from({ length: repeat }).map((_, idx) => (
        <div
          key={idx}
          aria-hidden={idx > 0 ? "true" : undefined}
          className="magic-marquee-track flex shrink-0 items-center justify-around [gap:var(--marquee-gap)]"
        >
          {children}
        </div>
      ))}
    </div>
  );
}

export function StudioMarquee() {
  return (
    <section
      aria-label="AIPaya core services"
      className="relative w-full overflow-hidden border-y border-[#111318]/10 bg-[#F4F1EA] py-6 sm:py-8"
    >
      {/* Subtle warm ivory edge fade masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F4F1EA] via-[#F4F1EA]/88 to-transparent sm:w-24 lg:w-36"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F4F1EA] via-[#F4F1EA]/88 to-transparent sm:w-24 lg:w-36"
        aria-hidden="true"
      />

      <Marquee duration="46s" gap="2.25rem" repeat={3}>
        {SERVICES.map((service) => (
          <div
            key={service.slug}
            className="flex items-center gap-9 sm:gap-11"
          >
            <Link
              href={`/services/${service.slug}`}
              className="font-display text-[20px] font-bold tracking-[-0.028em] whitespace-nowrap text-[#0C1220] transition-colors duration-200 hover:text-[#2447F9] sm:text-[26px] lg:text-[30px]"
            >
              {service.shortTitle}
            </Link>
            <span
              className="h-5 w-[1px] shrink-0 bg-[#111318]/18 sm:h-6"
              aria-hidden="true"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
