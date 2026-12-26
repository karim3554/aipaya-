"use client";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { ServiceDefinition } from "@/data/services";
import { getServiceTheme } from "@/data/serviceThemes";
import { Reveal } from "./Reveal";
import { Fan3DShowcase, Tilt3DStage } from "./Service3DMotion";
import { SERVICE_SPLIT_TITLES, getServiceFanCards } from "./ServiceFanCards";
import { WebsiteBrowserComposition } from "./WebsiteBrowserComposition";
import { WebAppDashboardComposition } from "./WebAppDashboardComposition";
import { DesktopAppComposition } from "./DesktopAppComposition";
import { MobileAppComposition } from "./MobileAppComposition";
import { AiAutomationComposition } from "./AiAutomationComposition";
import { AiVideoComposition } from "./AiVideoComposition";

/* Suitable realistic imagery per service — architecture, interfaces, devices,
   operations and studio equipment only. No people, no women, no copied
   reference images. Light, eye-comfortable pastel surfaces throughout. */
const IMAGES: Record<string, { hero: string; alt: string; forms: string[]; caption: string; sub: string }> = {
  "website-development": {
    hero: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=90&w=2560&auto=format&fit=crop",
    alt: "Modern architecture with glass and warm wood in daylight",
    forms: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547658719-da2b51169166?q=90&w=1800&auto=format&fit=crop",
    ],
    caption: "Designed like architecture.",
    sub: "Structure and light composed around your business.",
  },
  "web-application-development": {
    hero: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=90&w=2560&auto=format&fit=crop",
    alt: "Analytics dashboard with charts on a laptop screen",
    forms: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=90&w=1800&auto=format&fit=crop",
    ],
    caption: "Your business, on one screen.",
    sub: "Revenue and clients and tasks. Live and legible.",
  },
  "desktop-application-development": {
    hero: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=90&w=2560&auto=format&fit=crop",
    alt: "Logistics warehouse with trucks at loading docks",
    forms: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1553413077-190dd305871c?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=90&w=1800&auto=format&fit=crop",
    ],
    caption: "Every vehicle, every route.",
    sub: "The whole operation under your hand.",
  },
  "mobile-app-development": {
    hero: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=90&w=2560&auto=format&fit=crop",
    alt: "Smartphone showing a mobile app interface",
    forms: [
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=90&w=1800&auto=format&fit=crop",
    ],
    caption: "In their pocket, on their mind.",
    sub: "Booking and ordering in a few taps.",
  },
  "ai-business-automation": {
    hero: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=90&w=2560&auto=format&fit=crop",
    alt: "AI robotic hand reaching toward light",
    forms: [
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=90&w=1800&auto=format&fit=crop",
    ],
    caption: "The busywork, handled.",
    sub: "Routine handoffs run themselves. Your team approves what matters.",
  },
  "ai-video-creative-production": {
    hero: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=90&w=2560&auto=format&fit=crop",
    alt: "Professional video camera in a bright studio",
    forms: [
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=90&w=1800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=90&w=1800&auto=format&fit=crop",
    ],
    caption: "A studio, without the shoot.",
    sub: "Art-directed commercial film and campaign assets, mastered for every channel.",
  },
};

const SURFACES: Record<string, string> = {
  "website-development": "bg-[linear-gradient(155deg,#FAF8F3_0%,#FFF1E6_100%)]",
  "web-application-development": "bg-[linear-gradient(155deg,#F3F8FF_0%,#E7F0FF_100%)]",
  "desktop-application-development": "bg-[linear-gradient(155deg,#F1FBF6_0%,#E2F6EC_100%)]",
  "mobile-app-development": "bg-[linear-gradient(155deg,#F8F4FF_0%,#EFE8FF_100%)]",
  "ai-business-automation": "bg-[linear-gradient(155deg,#FEFCF2_0%,#FAF2DC_100%)]",
  "ai-video-creative-production": "bg-[linear-gradient(155deg,#FFF5F5_0%,#FDEAEC_100%)]",
};

export function ReferenceServiceChapter({ service, compact = false }: { service: ServiceDefinition; compact?: boolean }) {
  const theme = getServiceTheme(service.slug);
  const split = SERVICE_SPLIT_TITLES[service.slug] ?? { bold: service.shortTitle, italic: "", accent: theme.accent, statementLead: service.headline, statementItalic: "", statementSub: service.summary };
  const accent = split.accent;
  const img = IMAGES[service.slug];
  const price = service.startingPrice.replace(/^Starting from\s+/i, "");
  const timeline = service.timelineRange.replace(/^Estimated\s+/i, "").replace(/to/g, "–");
  const forms = service.useCases.slice(0, 3);

  return (
    <section id={service.slug} className={`scroll-mt-[104px] overflow-x-clip border-t border-[#111318]/10 py-20 text-[#0C1220] sm:py-24 ${SURFACES[service.slug] ?? ""}`}>
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <Reveal variant="up">
          <p style={{ color: accent }} className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em]">
            Service {service.number}
          </p>
          <h2 className="mt-3 font-monument text-[clamp(2.6rem,6vw,5.2rem)] font-black leading-[0.98] tracking-[-0.04em]">
            {split.bold}{" "}
            {split.italic ? <em style={{ color: accent, fontFamily: "inherit" }} className="font-normal italic">{split.italic}</em> : null}
          </h2>
          <p className="mt-5 max-w-[58ch] text-[18px] leading-[1.65] text-[#363D4E] sm:text-[20px]">{service.headline}.</p>
          <dl className="mt-8 grid grid-cols-3 gap-6 border-y border-[#111318]/12 py-6">
            <div><dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#4A5060]">Starting from</dt><dd className="mt-1 font-display text-[24px] font-bold sm:text-[30px]">{price}</dd></div>
            <div><dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#4A5060]">Delivered in</dt><dd style={{ color: accent }} className="mt-1 font-display text-[20px] font-bold sm:text-[26px]">{timeline}</dd></div>
            <div><dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#4A5060]">Reply within</dt><dd className="mt-1 font-display text-[20px] font-bold sm:text-[26px]">1 business day</dd></div>
          </dl>
        </Reveal>
      </div>

      {/* Full-bleed service scene: image fills the whole service area */}
      <Reveal variant="scale" className="mt-10 w-full">
        {service.slug === "website-development" ? (
          <div className="full-bleed-visual">
            <WebsiteBrowserComposition variant="hero" />
          </div>
        ) : service.slug === "web-application-development" ? (
          <div className="full-bleed-visual">
            <WebAppDashboardComposition variant="hero" />
          </div>
        ) : service.slug === "desktop-application-development" ? (
          <div className="full-bleed-visual">
            <DesktopAppComposition variant="hero" />
          </div>
        ) : service.slug === "mobile-app-development" ? (
          <div className="full-bleed-visual">
            <MobileAppComposition variant="hero" />
          </div>
        ) : service.slug === "ai-business-automation" ? (
          <div className="full-bleed-visual">
            <AiAutomationComposition variant="hero" />
          </div>
        ) : service.slug === "ai-video-creative-production" ? (
          <div className="full-bleed-visual">
            <AiVideoComposition variant="hero" />
          </div>
        ) : (
        <Tilt3DStage className="full-bleed-visual">
          <figure className="relative h-[62svh] min-h-[420px] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.hero} alt={img.alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1220]/55 via-transparent to-transparent" />
            <figcaption className="absolute bottom-0 left-0 max-w-[640px] p-6 text-white sm:p-10">
              <p className="font-display text-[28px] font-bold leading-tight sm:text-[40px]">{img.caption}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/85 sm:text-[17px]">{img.sub}</p>
            </figcaption>
            <span className="absolute right-5 top-5 rounded-full bg-white/90 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0C1220]">Concept interface</span>
          </figure>
        </Tilt3DStage>
        )}
      </Reveal>

      {!compact && (<>
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <Reveal variant="up">
          <p style={{ color: accent }} className="mt-16 font-mono text-[12px] font-semibold uppercase tracking-[0.14em]">Why it matters</p>
          <h3 className="mt-3 max-w-[22ch] font-display text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.03em]">
            {split.statementLead}{" "}
            {split.statementItalic ? <em style={{ color: accent, fontFamily: "inherit" }} className="font-normal italic">{split.statementItalic}</em> : null}
          </h3>
          <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.65] text-[#363D4E]">{split.statementSub}</p>
        </Reveal>

        {/* Three forms, alternating image / text like the reference */}
        <div className="mt-14 space-y-16">
          {forms.map((form, i) => (
            <Reveal key={form.title} variant="up">
              <article className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <figure className="overflow-hidden rounded-[20px] shadow-[0_30px_60px_-30px_rgba(12,24,56,0.35)]">
                  {service.slug === "website-development" ? (
                    <WebsiteBrowserComposition variant={(["projects", "studio", "responsive"] as const)[i]} />
                  ) : service.slug === "web-application-development" ? (
                    <WebAppDashboardComposition variant="form" />
                  ) : service.slug === "desktop-application-development" ? (
                    <DesktopAppComposition variant="form" />
                  ) : service.slug === "mobile-app-development" ? (
                    <MobileAppComposition variant="form" />
                  ) : service.slug === "ai-business-automation" ? (
                    <AiAutomationComposition variant="form" />
                  ) : service.slug === "ai-video-creative-production" ? (
                    <AiVideoComposition variant="form" />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={img.forms[i]} alt={form.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                  )}
                </figure>
                <div>
                  <p style={{ color: accent }} className="font-mono text-[13px] font-bold">0{i + 1}</p>
                  <h4 className="mt-2 font-display text-[28px] font-bold tracking-[-0.02em] sm:text-[34px]">{form.title}</h4>
                  <p className="mt-3 text-[16.5px] leading-[1.65] text-[#363D4E]">{form.description}.</p>
                  <ul className="mt-5 space-y-2.5">
                    {service.deliverables.slice(i * 2, i * 2 + 2).map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-[15px] leading-snug">
                        <Check style={{ color: accent }} className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.5]" aria-hidden="true" />{d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <Fan3DShowcase
          kicker="One service, three forms"
          headingLead="Watch it"
          headingItalic="open up"
          note={`From ${price}. Delivered in ${timeline}.`}
          accentColor={accent}
          cards={getServiceFanCards(service.slug)}
        />
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <Reveal variant="up">
          <p style={{ color: accent }} className="mt-16 font-mono text-[12px] font-semibold uppercase tracking-[0.14em]">What you receive</p>
          <h3 className="mt-3 font-display text-[clamp(1.8rem,3.6vw,3rem)] font-bold tracking-[-0.03em]">Everything included. <em style={{ color: accent, fontFamily: "inherit" }} className="font-normal italic">agreed in writing</em></h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {service.deliverables.slice(0, 4).map((d, i) => (
              <li key={d} className="rounded-[16px] border border-[#111318]/10 bg-white/85 p-5">
                <span style={{ color: accent }} className="font-mono text-[12px] font-bold">0{i + 1}</span>
                <p className="mt-2 text-[16px] font-medium leading-snug">{d}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal variant="up">
          <p style={{ color: accent }} className="mt-16 font-mono text-[12px] font-semibold uppercase tracking-[0.14em]">How it runs</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <li key={step.step} className="rounded-[16px] border border-[#111318]/10 bg-white/70 p-5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#4A5060]">Step {step.step}</span>
                <h4 className="mt-2 font-display text-[19px] font-bold">{step.title}</h4>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#363D4E]">{step.description}.</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal variant="up">
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-white/85 p-7 shadow-[0_24px_50px_-30px_rgba(12,24,56,0.35)] sm:p-10 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4A5060]">{service.shortTitle} from {price}</p>
              <h3 className="mt-2 font-display text-[28px] font-bold tracking-[-0.02em] sm:text-[36px]">Start with a written scope.</h3>
              <p className="mt-2 max-w-[52ch] text-[15.5px] leading-relaxed text-[#363D4E]">{service.pricingNote}. A direct reply within one business day. No obligation. Working with a smaller budget? Talk to us anyway. We are happy to listen and find a practical starting point.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/quote?service=${encodeURIComponent(service.quoteOption)}`} className="btn-studio inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#111318] px-7 text-[15px] font-semibold text-white hover:bg-[#2447F9]">
                Start a Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={`/services/${service.slug}`} className="btn-studio inline-flex min-h-[52px] items-center rounded-full border border-[#111318]/30 bg-white px-6 text-[15px] font-semibold hover:border-[#2447F9] hover:text-[#2447F9]">
                Explore {service.shortTitle}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
      </>)}
      {compact && (
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 pt-8 sm:px-8">
          <p className="max-w-[52ch] text-[16px] leading-relaxed text-[#363D4E]">{service.summary}</p>
          <Link href={`/services/${service.slug}`} className="btn-studio inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#111318] px-6 text-[15px] font-semibold text-white hover:bg-[#2447F9]">Explore {service.shortTitle} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      )}
    </section>
  );
}
