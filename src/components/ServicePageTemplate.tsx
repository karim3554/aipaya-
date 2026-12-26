import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle, Users, Wrench } from "lucide-react";
import { SERVICES, type ServiceDefinition } from "@/data/services";
import { WebsiteDevelopmentPreview } from "./WebsiteDevelopmentPreview";
import { WebApplicationDashboardPreview } from "./WebApplicationDashboardPreview";
import { DesktopAppPreview } from "./DesktopAppPreview";
import { MobileAppPreview } from "./MobileAppPreview";
import { AiAutomationPreview } from "./AiAutomationPreview";
import { AiVideoPreview } from "./AiVideoPreview";
import { Tilt3DStage, ScrollLitStatement, Fan3DShowcase } from "./Service3DMotion";
import { SERVICE_SPLIT_TITLES, getServiceFanCards } from "./ServiceFanCards";
import { FaqAccordion } from "./FaqAccordion";
import { CtaBand } from "./CtaBand";
import { Reveal } from "./Reveal";
import { MonumentTitle } from "./MonumentTitle";
import { breadcrumbSchema, JsonLd, SITE_URL } from "./JsonLd";

function renderServicePreview(slug: string) {
  switch (slug) {
    case "website-development":
      return <WebsiteDevelopmentPreview />;
    case "web-application-development":
      return <WebApplicationDashboardPreview />;
    case "desktop-application-development":
      return <DesktopAppPreview />;
    case "mobile-app-development":
      return <MobileAppPreview />;
    case "ai-business-automation":
      return <AiAutomationPreview />;
    default:
      return <AiVideoPreview />;
  }
}

export function ServicePageTemplate({ service }: { service: ServiceDefinition }) {
  const related = SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));
  const split =
    SERVICE_SPLIT_TITLES[service.slug] ?? SERVICE_SPLIT_TITLES["website-development"];
  const fanCards = getServiceFanCards(service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: "AIPaya",
      url: SITE_URL,
    },
    areaServed: ["US", "Worldwide"],
    audience: {
      "@type": "BusinessAudience",
      audienceType: service.whoNeedsIt.map((w) => w.title).join(", "),
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: service.startingPrice.replace(/[^0-9]/g, ""),
      description: `${service.startingPrice}. ${service.timelineRange}. ${service.pricingNote}.`,
      url: `${SITE_URL}/quote`,
      availability: "https://schema.org/InStock",
    },
  };

  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.shortTitle, path: `/services/${service.slug}` },
  ]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={[serviceJsonLd, crumbs, faqJsonLd]} />

      {/* 1. Unified Full-Width Reference Hero + 3D Scroll-Tilting Product Stage (All 6 Services) */}
      <section className="relative overflow-x-clip border-b border-[#111318]/10 bg-ivory-architectural pt-[108px] pb-16 text-[#111318] sm:pt-[122px] sm:pb-20 lg:pt-[128px] lg:pb-24">
        <div className="relative z-10 mx-auto w-full max-w-[1420px] px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="flex min-w-0 flex-col items-start lg:col-span-7">
              <p
                style={{ color: split.accent }}
                className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] sm:text-[13.5px]"
              >
                <span
                  style={{ backgroundColor: split.accent }}
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  aria-hidden="true"
                />
                <span>
                  SERVICE {service.number} · {service.shortTitle.toUpperCase()}
                </span>
              </p>

              <h1
                style={{
                  fontFamily:
                    "var(--font-archivo-monument), system-ui, -apple-system, sans-serif",
                }}
                className="mt-3.5 text-[clamp(2.5rem,5.4vw,4.75rem)] font-monument font-black leading-[0.98] tracking-[-0.04em] text-[#0C1220]"
              >
                <span className="hero-line-1 block">
                  {split.bold}{" "}
                  <em
                    style={{
                      color: split.accent,
                      fontFamily: "inherit",
                    }}
                    className="font-normal italic tracking-[-0.015em]"
                  >
                    {split.italic}
                  </em>
                </span>
              </h1>

              <p className="hero-copy-enter mt-5 max-w-[54ch] text-[18.5px] font-semibold leading-[1.38] tracking-[-0.016em] text-[#0C1220] sm:text-[21px]">
                {service.headline}
              </p>

              <p className="hero-copy-enter mt-2.5 max-w-[56ch] text-[16px] font-medium leading-[1.6] tracking-[-0.008em] text-[#2D3446] sm:text-[17.5px]">
                {service.summary}
              </p>
            </div>

            <div className="flex min-w-0 flex-col gap-4 lg:col-span-5 lg:items-end">
              {/* Crisp 3-Fact Transparency Card */}
              <div className="hero-copy-enter w-full rounded-[14px] border border-[#111318]/12 bg-white/94 p-4.5 shadow-[0_14px_32px_-22px_rgba(12,18,32,0.2)] sm:p-5">
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3.5">
                  <div className="min-w-0 rounded-[10px] border border-[#111318]/8 bg-[#FAF8F3] px-3 py-2.5">
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4A5060]">
                      Investment
                    </dt>
                    <dd className="mt-1 font-display text-[15px] font-bold leading-snug tracking-[-0.02em] text-[#0C1220]">
                      {service.startingPrice}
                    </dd>
                  </div>
                  <div className="min-w-0 rounded-[10px] border border-[#111318]/8 bg-[#FAF8F3] px-3 py-2.5">
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4A5060]">
                      Timeline
                    </dt>
                    <dd
                      style={{ color: split.accent }}
                      className="mt-1 font-display text-[14px] font-bold leading-snug tracking-[-0.015em]"
                    >
                      {service.timelineRange}
                    </dd>
                  </div>
                  <div className="min-w-0 rounded-[10px] border border-[#111318]/8 bg-[#FAF8F3] px-3 py-2.5">
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4A5060]">
                      Response
                    </dt>
                    <dd className="mt-1 font-display text-[14px] font-bold leading-snug tracking-[-0.015em] text-[#0C1220]">
                      Reply within 1 business day
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 border-t border-[#111318]/8 pt-2.5 text-[12.5px] leading-snug text-[#363D4E]/85">
                  {service.pricingNote}
                </p>
              </div>

              <div className="hero-cta-enter flex w-full flex-wrap items-center gap-3 lg:justify-end">
                <Link
                  href={`/quote?service=${encodeURIComponent(service.quoteOption)}`}
                  className="group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#1638E8] px-7 text-[15px] font-bold tracking-[-0.01em] text-white shadow-[0_18px_36px_-10px_rgba(22,56,232,0.58)] ring-1 ring-[#0F2AC2]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0C1220] motion-reduce:transform-none motion-reduce:transition-none sm:px-8"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#111318]/30 bg-white px-6 text-[15px] font-semibold tracking-[-0.01em] text-[#111318] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2447F9] hover:text-[#2447F9] motion-reduce:transform-none motion-reduce:transition-none sm:px-7"
                >
                  <span>Get a Quick Estimate</span>
                </Link>
              </div>

              <p className="hero-cta-enter text-[13px] font-medium text-[#363D4E]/85 lg:text-right">
                Share a short brief or request a call · Written reply within 1 business day · No obligation
              </p>
            </div>
          </div>

          {/* Full-Width 3D Scroll-Tilting Interactive Product Stage */}
          <div className="mt-10 sm:mt-12">
            {service.slug === "website-development" || service.slug === "web-application-development" || service.slug === "desktop-application-development" || service.slug === "mobile-app-development" || service.slug === "ai-business-automation" || service.slug === "ai-video-creative-production" ? (
              renderServicePreview(service.slug)
            ) : (
              <Tilt3DStage>{renderServicePreview(service.slug)}</Tilt3DStage>
            )}
          </div>
        </div>
      </section>

      {/* 2. Scroll-Lit Editorial Statement Band */}
      <section className="overflow-x-clip border-b border-ink/10 bg-[#FAF8F3] py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <ScrollLitStatement
            kicker="Why it matters"
            lead={split.statementLead}
            emphasis={split.statementItalic}
            sub={split.statementSub}
            accentColor={split.accent}
          />
        </div>
      </section>

      {/* Extractable Overview Table */}
      <section className="overflow-x-clip border-b border-ink/10 bg-paper py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2>
                <MonumentTitle
                  text={`${service.title} at a glance`}
                  trigger="scroll"
                  className="text-[clamp(1.85rem,3.9vw,3.25rem)] leading-[1.06] tracking-[-0.036em] text-ink"
                />
              </h2>
              <Reveal variant="up" delay={70}>
                <p className="mt-4 max-w-[52ch] text-[16.5px] leading-[1.65] text-ink-muted">
                  {service.summary}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal variant="up" delay={110}>
                <div className="overflow-x-auto rounded-[12px] border border-ink/12 bg-surface px-6 py-4 shadow-2xs sm:px-8 sm:py-5">
                  <table className="w-full border-collapse text-left text-[15.5px]">
                    <tbody className="divide-y divide-ink/12">
                      <tr>
                        <th scope="row" className="w-40 py-4 pr-4 font-semibold text-ink">Primary focus</th>
                        <td className="py-4 text-ink-muted">{service.solutionsBuilt[0]}</td>
                      </tr>
                      <tr>
                        <th scope="row" className="w-40 py-4 pr-4 font-semibold text-ink">Scoping</th>
                        <td className="py-4 text-ink-muted">Scoped individually after written discovery brief</td>
                      </tr>
                      <tr>
                        <th scope="row" className="w-40 py-4 pr-4 font-semibold text-ink">Delivery</th>
                        <td className="py-4 text-ink-muted">Four-stage milestone execution with documented handover</td>
                      </tr>
                      <tr>
                        <th scope="row" className="w-40 py-4 pr-4 font-semibold text-ink">Ownership</th>
                        <td className="py-4 text-ink-muted">Full client ownership of custom deliverables upon completion</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Who Needs This Service */}
      <section className="overflow-x-clip border-b border-ink/10 bg-surface py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <h2>
            <MonumentTitle
              text="Who needs this service"
              trigger="scroll"
              icon={<Users className="h-6 w-6 shrink-0 text-[#2447F9] sm:h-7 sm:w-7" aria-hidden="true" />}
              className="text-[clamp(1.85rem,3.9vw,3.25rem)] leading-[1.06] tracking-[-0.036em] text-ink"
            />
          </h2>
          <Reveal variant="up" delay={70}>
            <p className="mt-3 max-w-[54ch] text-[17px] font-medium leading-[1.6] text-ink-muted sm:text-[18.5px]">
              Built for organizations solving concrete operational goals
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {service.whoNeedsIt.map((audience, idx) => {
              const cardAccents = [
                {
                  tint: "from-[#2447F9]/[0.06] via-transparent to-transparent",
                  badge: "bg-[#2447F9]/10 text-[#2447F9] ring-[#2447F9]/15",
                  icon: "text-[#2447F9]",
                },
                {
                  tint: "from-emerald-500/[0.06] via-transparent to-transparent",
                  badge: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/15",
                  icon: "text-emerald-600",
                },
                {
                  tint: "from-violet-500/[0.06] via-transparent to-transparent",
                  badge: "bg-violet-500/10 text-violet-700 ring-violet-500/15",
                  icon: "text-violet-600",
                },
              ][idx % 3];

              return (
                <Reveal key={audience.title} variant="up" delay={idx * 75} className="h-full">
                  <article className="relative flex h-full flex-col overflow-hidden rounded-[14px] border border-ink/10 bg-white p-6 shadow-[0_12px_28px_-20px_rgba(12,18,32,0.16)]">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${cardAccents.tint}`}
                    />
                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[12px] font-bold tracking-[0.06em] ring-1 ${cardAccents.badge}`}
                      >
                        <Users className={`h-3.5 w-3.5 shrink-0 ${cardAccents.icon}`} aria-hidden="true" />
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                      </span>
                    </div>
                    <h3 className="relative z-10 mt-5 font-display text-[21px] font-bold leading-snug tracking-[-0.02em] text-ink">
                      {audience.title}
                    </h3>
                    <p className="relative z-10 mt-2.5 text-[15.5px] leading-[1.65] text-ink-muted">
                      {audience.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Problems & Solutions — 2-Column Visual Contrast Band + Tech Stack */}
      <section className="overflow-x-clip border-b border-ink/10 bg-paper py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Left Column: Common Problems Addressed (Soft Warm-Tinted Cards) */}
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-amber-800">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                Challenges solved
              </span>
              <h2 className="mt-3">
                <MonumentTitle
                  text="Common problems addressed"
                  trigger="scroll"
                  className="text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.034em] text-ink"
                />
              </h2>
              <ul className="mt-7 space-y-3.5">
                {service.problemsSolved.map((problem, idx) => (
                  <li key={problem}>
                    <Reveal
                      variant="up"
                      delay={idx * 60}
                      className="flex items-start gap-3.5 rounded-[14px] border border-amber-900/12 bg-[#FFF9F2] p-4.5 shadow-[0_10px_24px_-18px_rgba(120,53,15,0.18)]"
                    >
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-700">
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 text-[15px] leading-[1.6] text-ink/90">
                        {problem}
                      </span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Types of Solutions (Crisp White Cards with Emerald/Cobalt Check Pills) */}
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#2447F9]/10 px-3 py-1 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#2447F9]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2447F9]" aria-hidden="true" />
                Solutions we build
              </span>
              <h2 className="mt-3">
                <MonumentTitle
                  text="Types of solutions AIPaya can build"
                  trigger="scroll"
                  className="text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.08] tracking-[-0.034em] text-ink"
                />
              </h2>
              <ul className="mt-7 space-y-3.5">
                {service.solutionsBuilt.map((sol, idx) => {
                  const isEmerald = idx % 2 === 1;
                  return (
                    <li key={sol}>
                      <Reveal
                        variant="up"
                        delay={idx * 60}
                        className="flex items-start gap-3.5 rounded-[14px] border border-ink/10 bg-white p-4.5 shadow-[0_12px_28px_-20px_rgba(12,18,32,0.18)] transition-colors hover:border-[#2447F9]/30 motion-reduce:transition-none"
                      >
                        <span
                          className={`mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold ${
                            isEmerald
                              ? "bg-emerald-500/12 text-emerald-700"
                              : "bg-[#2447F9]/10 text-[#2447F9]"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{String(idx + 1).padStart(2, "0")}</span>
                        </span>
                        <span className="min-w-0 text-[15px] font-medium leading-[1.6] text-ink">
                          {sol}
                        </span>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Technologies & Capabilities Strip */}
          <Reveal variant="up" delay={90} className="mt-12">
            <div className="rounded-[16px] bg-obsidian bg-studio-grid p-6 text-white shadow-[0_18px_40px_-24px_rgba(12,18,32,0.45)] sm:p-8">
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-soft">
                    <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Technologies and capabilities</span>
                  </div>
                  <h3 className="mt-2 font-display text-[21px] font-bold leading-snug text-white sm:text-[23px]">
                    Proven tools chosen for maintainability
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-white/74">
                    Tool selection follows project requirements and integration needs for long-term upkeep rather than passing trends
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/16 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[12px] text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Sticky 3D Fan-Out Showcase — Three Tailored Product Forms */}
      <Fan3DShowcase
        cards={fanCards}
        accentColor={split.accent}
        note={`${service.startingPrice} · ${service.timelineRange} · ${service.pricingNote}`}
      />

      {/* What You Receive — Bento Deliverable Tiles */}
      <section className="overflow-x-clip border-b border-ink/10 bg-surface py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2447F9]">
              Deliverables
            </span>
            <h2 className="mt-2">
              <MonumentTitle
                text="What you receive"
                trigger="scroll"
                className="text-[clamp(1.85rem,3.9vw,3.25rem)] leading-[1.06] tracking-[-0.036em] text-ink"
              />
            </h2>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item, idx) => (
              <li key={item} className="h-full">
                <Reveal
                  variant="up"
                  delay={idx * 60}
                  className="relative flex h-full flex-col justify-between overflow-hidden rounded-[14px] border border-ink/10 bg-white p-6 shadow-[0_12px_28px_-20px_rgba(12,18,32,0.18)] transition-colors hover:border-[#2447F9]/35 motion-reduce:transition-none"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#2447F9] via-[#4F75FF]/70 to-transparent"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2447F9]/10 text-[#2447F9]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[12px] font-semibold tracking-[0.06em] text-ink-muted/75">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 text-[15.5px] font-medium leading-[1.58] text-ink">
                    {item}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Commercial Use Cases — Editorial Horizontal Cards */}
      <section className="overflow-x-clip border-b border-ink/10 bg-paper py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Real-world applications
            </span>
            <h2 className="mt-2">
              <MonumentTitle
                text="Business use cases"
                trigger="scroll"
                className="text-[clamp(1.85rem,3.9vw,3.25rem)] leading-[1.06] tracking-[-0.036em] text-ink"
              />
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {service.useCases.map((uc, idx) => (
              <Reveal key={uc.title} variant="up" delay={idx * 70}>
                <article className="group grid items-start gap-4 rounded-[14px] border border-ink/10 bg-white p-6 shadow-[0_12px_28px_-20px_rgba(12,18,32,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2447F9]/30 hover:shadow-[0_18px_36px_-22px_rgba(12,18,32,0.24)] motion-reduce:transform-none motion-reduce:transition-none md:grid-cols-12 md:items-center md:gap-8 md:p-7">
                  <div className="flex items-center gap-3 md:col-span-5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#2447F9]/[0.08] font-mono text-[13px] font-bold tracking-[0.06em] text-[#2447F9]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-[20px] font-bold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-[#2447F9] motion-reduce:transition-none sm:text-[22px]">
                      {uc.title}
                    </h3>
                  </div>
                  <p className="text-[15.5px] leading-[1.65] text-ink-muted md:col-span-7">
                    {uc.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Process — Homepage Milestone Card Visual Polish */}
      <section className="overflow-x-clip border-b border-ink/10 bg-surface py-24 lg:py-28">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2447F9]">
              Delivery process
            </span>
            <h2 className="mt-2">
              <MonumentTitle
                text={`How we deliver ${service.shortTitle.toLowerCase()}`}
                trigger="scroll"
                className="text-[clamp(1.85rem,3.9vw,3.25rem)] leading-[1.06] tracking-[-0.036em] text-ink"
              />
            </h2>
          </div>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {service.process.map((step, idx) => (
              <li key={step.step} className="h-full">
                <Reveal variant="up" delay={idx * 85} className="h-full">
                  <article className="process-card relative flex h-full flex-col overflow-hidden rounded-[14px] border border-ink/10 bg-white p-7 shadow-[0_14px_34px_-22px_rgba(12,18,32,0.22)]">
                    {/* Top cobalt progress track & animated fill bar */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-[#2447F9]/10"
                    >
                      <div className="process-progress-bar h-full w-full bg-gradient-to-r from-[#2447F9] to-[#4F75FF]" />
                    </div>

                    {/* Large translucent watermark stage number */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute top-3 right-4 font-display text-[82px] font-bold leading-none tracking-[-0.05em] text-[#2447F9]/[0.06]"
                    >
                      {step.step}
                    </span>

                    <div className="relative z-10 flex flex-1 flex-col">
                      <span className="font-mono text-[13px] font-bold tracking-[0.08em] text-[#2447F9]">
                        {step.step}
                      </span>
                      <h3 className="mt-4 font-display text-[21px] font-bold leading-[1.2] tracking-[-0.022em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.65] text-ink-muted">
                        {step.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service-Specific FAQ */}
      <section className="overflow-x-clip border-b border-ink/10 bg-paper py-24 lg:py-28">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <div className="mb-10">
            <h2>
              <MonumentTitle
                text="Frequently asked questions"
                trigger="scroll"
                className="text-[clamp(1.85rem,3.9vw,3.25rem)] leading-[1.06] tracking-[-0.036em] text-ink"
              />
            </h2>
          </div>
          <Reveal variant="up" delay={70}>
            <FaqAccordion items={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Related Services */}
      <section className="overflow-x-clip bg-surface py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="mb-10">
            <h2>
              <MonumentTitle
                text="Related services"
                trigger="scroll"
                className="text-[clamp(1.85rem,3.9vw,3.25rem)] leading-[1.06] tracking-[-0.036em] text-ink"
              />
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((rel, idx) => (
              <Reveal key={rel.slug} variant="up" delay={idx * 75} className="h-full">
                <Link
                  href={`/services/${rel.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[14px] border border-ink/10 bg-white p-6 shadow-[0_12px_28px_-20px_rgba(12,18,32,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2447F9]/35 motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <div>
                    <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#2447F9]">
                      Service {rel.number}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-ink transition-colors group-hover:text-[#2447F9] motion-reduce:transition-none">
                      {rel.shortTitle}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">{rel.summary}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink group-hover:text-[#2447F9]">
                    Explore {rel.shortTitle}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading={`Plan your ${service.shortTitle.toLowerCase()} project`}
        description="Share your objectives and target timeline along with your existing systems to receive a structured scope recommendation"
        primaryLabel="Start a Project"
        primaryHref={`/quote?service=${encodeURIComponent(service.quoteOption)}`}
        secondaryLabel="Get a Quick Estimate"
        secondaryHref="/contact"
      />
    </>
  );
}
