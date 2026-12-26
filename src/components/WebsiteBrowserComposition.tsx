"use client";

import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";

/**
 * Premium service-specific visual for Website Development:
 * a sophisticated browser window presenting an architectural studio website.
 * Illustrative composition only — no client logo or portfolio claim.
 */
export function WebsiteBrowserComposition({
  variant = "hero",
}: {
  variant?: "hero" | "projects" | "studio" | "responsive";
}) {
  if (variant !== "hero") return <WebsiteDetailComposition variant={variant} />;

  return (
    <div className="relative flex h-full min-h-[460px] w-full items-center justify-center overflow-hidden bg-[#EEF3F8] px-4 py-10 sm:min-h-[560px] sm:px-10 lg:px-16">
      {/* quiet architectural grid, slate on off-white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(71,85,105,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(71,85,105,0.06)_1px,transparent_1px)] [background-size:72px_72px]"
      />
      {/* secondary window, controlled depth */}
      <div
        aria-hidden="true"
        className="absolute right-[4%] top-[9%] hidden h-[58%] w-[34%] rotate-[1.2deg] overflow-hidden rounded-[14px] border border-slate-300/70 bg-white shadow-[0_30px_70px_-35px_rgba(15,35,65,0.35)] lg:block"
      >
        <div className="flex h-8 items-center gap-1.5 border-b border-slate-200 bg-[#F8FAFC] px-3">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
        </div>
        <div className="relative h-[calc(100%-2rem)]">
          <Image src="/images/preview-arch-interior.webp" alt="" fill quality={90} sizes="480px" className="object-cover" />
        </div>
      </div>

      {/* main browser window */}
      <figure className="relative z-10 w-full max-w-[1060px] overflow-hidden rounded-[16px] border border-slate-300/80 bg-white shadow-[0_45px_100px_-45px_rgba(15,35,65,0.45)]">
        <div className="flex items-center gap-3 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3 sm:px-5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#94A3B8]" />
          </span>
          <span className="mx-auto flex w-full max-w-[420px] items-center justify-center gap-1.5 rounded-md bg-white px-3 py-1.5 font-mono text-[11px] text-slate-500 ring-1 ring-slate-200">
            <Lock className="h-3 w-3" aria-hidden="true" />
            architecture-studio.example
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 sm:block">Concept</span>
        </div>

        <div className="grid lg:grid-cols-[42%_58%]">
          <div className="flex flex-col justify-between bg-[#FBFCFE] p-6 sm:p-9 lg:p-11">
            <div>
              <div className="flex items-center justify-between">
                <p className="font-display text-[13px] font-bold uppercase tracking-[0.3em] text-slate-900">Atelier</p>
                <nav aria-hidden="true" className="hidden gap-5 text-[12px] font-medium text-slate-500 sm:flex">
                  <span className="text-slate-900">Projects</span>
                  <span>Studio</span>
                  <span>Journal</span>
                  <span>Contact</span>
                </nav>
              </div>
              <p className="mt-10 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#2563EB] sm:mt-14">
                Architecture &amp; Interiors
              </p>
              <p className="mt-4 font-display text-[38px] font-bold leading-[1.02] tracking-[-0.035em] text-slate-950 sm:text-[52px] lg:text-[58px]">
                Space, light,
                <br />
                and structure.
              </p>
              <p className="mt-5 max-w-[34ch] text-[14.5px] leading-[1.65] text-slate-600 sm:text-[15.5px]">
                Homes and workplaces composed around how people actually live, work, and gather.
              </p>
            </div>
            <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-[12px] font-semibold text-white">
                View projects <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400">Est. concept · 01</span>
            </div>
          </div>

          <div className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-[560px]">
            <Image
              src="/images/preview-arch-pavilion.webp"
              alt="Cinematic modern architectural pavilion in soft daylight"
              fill
              quality={92}
              sizes="(max-width: 1024px) 96vw, 640px"
              className="object-cover"
            />
            <figcaption className="absolute bottom-4 left-4 flex items-center gap-3 rounded-lg bg-white/92 px-3.5 py-2.5 shadow-[0_16px_35px_-18px_rgba(15,35,65,0.45)] backdrop-blur">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">Featured</span>
              <span className="text-[12.5px] font-semibold text-slate-900">Pavilion House</span>
              <span className="text-[11.5px] text-slate-500">Residential · 2026</span>
            </figcaption>
          </div>
        </div>
      </figure>
    </div>
  );
}

function WebsiteDetailComposition({ variant }: { variant: "projects" | "studio" | "responsive" }) {
  const config = {
    projects: {
      label: "Projects index",
      title: "Selected work, clearly organised.",
      images: ["/images/preview-arch-hero.webp", "/images/preview-arch-desert.webp", "/images/preview-arch-interior.webp"],
    },
    studio: {
      label: "Studio page",
      title: "A practice with a point of view.",
      images: ["/images/preview-arch-interior.webp", "/images/preview-arch-pavilion.webp"],
    },
    responsive: {
      label: "Responsive layout",
      title: "The same composition, every screen.",
      images: ["/images/preview-arch-desert.webp", "/images/preview-arch-hero.webp"],
    },
  }[variant];

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF3F8] p-4 sm:p-6">
      <div className="flex h-full flex-col overflow-hidden rounded-[12px] border border-slate-300/80 bg-white shadow-[0_30px_65px_-35px_rgba(15,35,65,0.4)]">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">{config.label}</span>
        </div>
        <div className="p-5 sm:p-7">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">Architecture Studio</p>
          <p className="mt-2 max-w-[18ch] font-display text-[24px] font-bold leading-[1.08] tracking-[-0.03em] text-slate-950 sm:text-[32px]">
            {config.title}
          </p>
        </div>
        <div className={`grid flex-1 gap-3 px-5 pb-5 sm:px-7 sm:pb-7 ${config.images.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
          {config.images.map((src, i) => (
            <div key={src} className="relative min-h-[110px] overflow-hidden rounded-[8px] bg-slate-100">
              <Image src={src} alt="" fill quality={88} sizes="360px" className="object-cover" />
              <span className="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-slate-700">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
