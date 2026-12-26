import {
  Briefcase,
  Building2,
  Code2,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface IndustrySector {
  name: string;
  focus: string;
  icon: LucideIcon;
}

const INDUSTRIES: IndustrySector[] = [
  {
    name: "B2B SaaS & Software",
    focus: "Multi-tenant web applications, customer portals, and product launch campaigns",
    icon: Code2,
  },
  {
    name: "Professional Services",
    focus: "Authority websites, structured client intake flows, and document automation",
    icon: Briefcase,
  },
  {
    name: "E-Commerce & Retail",
    focus: "Fast custom storefronts, inventory dashboards, and paid social video assets",
    icon: ShoppingBag,
  },
  {
    name: "Healthcare & Clinics",
    focus: "Accessible patient-facing sites, booking portals, and inquiry triage workflows",
    icon: HeartPulse,
  },
  {
    name: "Real Estate & Architecture",
    focus: "Property showcases, interactive search platforms, and commercial visual tours",
    icon: Building2,
  },
  {
    name: "Logistics & Operations",
    focus: "Internal dispatch systems, desktop utilities, and automated reporting pipelines",
    icon: Truck,
  },
  {
    name: "Financial Services",
    focus: "Structured advisory websites, secure client portals, and data-driven tools",
    icon: Landmark,
  },
  {
    name: "Education & Training",
    focus: "Learning portals, enrollment web apps, and clear instructional video production",
    icon: GraduationCap,
  },
];

export function IndustriesBand() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="relative overflow-hidden border-y border-ink/10 bg-paper py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="bg-intro-dot-grid absolute inset-0 opacity-65" />
        <div className="absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(36,71,249,0.07)_0%,rgba(36,71,249,0)_70%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <Reveal variant="up" className="max-w-3xl">
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2447F9]">
            Cross-Sector Execution
          </p>
          <h2
            id="industries-heading"
            className="mt-3 font-display text-[35px] font-bold leading-[1.04] tracking-[-0.036em] text-ink sm:text-[46px] lg:text-[54px]"
          >
            Industries we build for
          </h2>
          <p className="mt-4 max-w-[56ch] text-[17px] leading-[1.65] text-ink-muted">
            Our software architecture, AI workflows, and creative production adapt to the operational realities of different business models
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {INDUSTRIES.map((sector, idx) => {
            const Icon = sector.icon;
            return (
              <Reveal key={sector.name} variant="up" delay={idx * 50} className="h-full">
                <article className="group flex h-full flex-col rounded-[12px] border border-ink/10 bg-white/90 p-6 shadow-[0_10px_28px_-22px_rgba(17,19,24,0.18)] backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#2447F9]/35 hover:bg-white hover:shadow-[0_16px_34px_-20px_rgba(36,71,249,0.2)] motion-reduce:transition-none">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#2447F9]/15 bg-[#2447F9]/[0.07] text-[#2447F9] transition-colors duration-200 group-hover:border-[#2447F9]/30 group-hover:bg-[#2447F9]/[0.12] motion-reduce:transition-none">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[18.5px] font-bold leading-[1.22] tracking-[-0.02em] text-ink">
                    {sector.name}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.58] text-ink-muted">
                    {sector.focus}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
