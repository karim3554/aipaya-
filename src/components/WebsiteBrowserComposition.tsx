"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/**
 * Website Development visual per Akram correction:
 * the building image covers the ENTIRE allocated area edge-to-edge,
 * with the writing overlaid on top of the image in big type.
 * No white area, no browser window inside margins.
 * Illustrative concept only — no client logo or portfolio claim, no people.
 */
export function WebsiteBrowserComposition({
  variant = "hero",
}: {
  variant?: "hero" | "projects" | "studio" | "responsive";
}) {
  if (variant !== "hero") return <WebsiteDetailComposition variant={variant} />;

  return (
    <figure className="relative h-[78svh] min-h-[520px] w-full overflow-hidden">
      {/* Building image covering the whole area, edge to edge */}
      <Image
        src="/images/preview-arch-pavilion.webp"
        alt="Cinematic modern architectural building in soft daylight"
        fill
        priority
        quality={92}
        sizes="100vw"
        className="object-cover"
      />
      {/* readability scrim only, image stays fully visible */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1526]/72 via-[#0B1526]/18 to-[#0B1526]/28" />

      {/* top bar over the image */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-10 py-8 text-white sm:px-14 lg:px-20">
        <p className="font-display text-[14px] font-bold uppercase tracking-[0.32em]">Atelier</p>
        <nav aria-hidden="true" className="hidden gap-8 text-[13px] font-medium text-white/85 sm:flex">
          <span className="text-white">Projects</span>
          <span>Studio</span>
          <span>Journal</span>
          <span>Contact</span>
        </nav>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">Concept</span>
      </div>

      {/* BIG writing over the image */}
      <figcaption className="absolute inset-x-0 bottom-0 px-10 pb-12 text-white sm:px-14 sm:pb-16 lg:px-20">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
          Architecture &amp; Interiors
        </p>
        <p className="mt-4 max-w-[14ch] font-display text-[clamp(3rem,8.5vw,7.5rem)] font-black leading-[0.96] tracking-[-0.04em]">
          Space, light, and structure.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-slate-950">
            View projects <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-white/88 sm:text-[16px]">
            Homes and workplaces composed around how people actually live, work, and gather.
          </p>
          <span className="ml-auto hidden font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/75 lg:block">
            Featured · Pavilion House · 2026
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

function WebsiteDetailComposition({ variant }: { variant: "projects" | "studio" | "responsive" }) {
  const config = {
    projects: {
      label: "Projects index",
      title: "Selected work, clearly organised.",
      image: "/images/preview-arch-hero.webp",
    },
    studio: {
      label: "Studio page",
      title: "A practice with a point of view.",
      image: "/images/preview-arch-interior.webp",
    },
    responsive: {
      label: "Responsive layout",
      title: "The same composition, every screen.",
      image: "/images/preview-arch-desert.webp",
    },
  }[variant];

  return (
    <figure className="relative aspect-[4/3] w-full overflow-hidden">
      {/* image covers the whole allocated area */}
      <Image src={config.image} alt="" fill quality={90} sizes="(max-width: 1024px) 96vw, 720px" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1526]/70 via-transparent to-[#0B1526]/20" />
      <span className="absolute left-5 top-5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:left-7 sm:top-7">
        {config.label}
      </span>
      <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
        <p className="max-w-[16ch] font-display text-[clamp(1.9rem,4vw,3rem)] font-black leading-[1.02] tracking-[-0.035em]">
          {config.title}
        </p>
      </figcaption>
    </figure>
  );
}
