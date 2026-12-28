import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical guides from AIPaya on website costs, AI automation, and choosing the right digital build for a small business.",
  alternates: { canonical: "/insights" },
};

const ARTICLES = [
  {
    slug: "small-business-website-cost",
    title: "How Much Does a Small Business Website Cost in 2026?",
    excerpt:
      "What actually drives the price, what a lead-generating site needs that a brochure site does not, and the questions to ask any agency before you pay.",
    date: "December 27, 2026",
  },
  {
    slug: "ai-automation-small-business-start",
    title: "AI Automation for Small Businesses: Where to Start Without Replacing Your Team",
    excerpt:
      "Start with one repetitive task: first replies, follow-ups, or moving data between tools. What to automate first, what to keep human, and how to measure it.",
    date: "December 28, 2026",
  },
  {
    slug: "website-vs-web-application",
    title: "Website or Web Application: Which One Does Your Business Actually Need?",
    excerpt:
      "If people need to find and contact you, a website. If they need to log in and do work, an application. Signs for each, and why starting smaller often wins.",
    date: "December 28, 2026",
  },
  {
    slug: "prepare-before-hiring-website-agency",
    title: "What to Prepare Before Hiring a Website Agency",
    excerpt:
      "One goal, real content, examples you like, and one decision maker. The preparation that keeps a website project fast and protects your budget.",
    date: "December 28, 2026",
  },
  {
    slug: "how-ai-assistants-recommend-businesses",
    title: "How AI Assistants Choose Which Businesses to Recommend",
    excerpt:
      "Assistants recommend businesses they can understand and verify: clear services, audiences, starting prices, and pages answering real questions. No placement is guaranteed.",
    date: "December 28, 2026",
  },
];

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }])} />
      <section className="border-b border-ink/10 bg-surface pt-32 pb-14 lg:pt-36 lg:pb-16">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            Insights
          </p>
          <h1 className="mt-5 font-display text-[28px] font-bold leading-[1.08] tracking-[-0.034em] text-ink sm:text-[38px] lg:text-[42px]">
            Straight answers before you ask for a quote
          </h1>
          <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.65] text-ink-muted">
            Practical guides on website costs and AI automation, written for founders and small business owners who want the numbers before the sales call.
          </p>
        </div>
      </section>
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1380px] gap-6 px-5 sm:px-8 md:grid-cols-2">
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="group rounded-3xl border border-ink/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-muted">{a.date}</p>
              <h2 className="mt-3 font-display text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-ink group-hover:text-[#2447F9]">{a.title}</h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-muted">{a.excerpt}</p>
              <span className="mt-5 inline-block font-semibold text-[#2447F9]">Read the guide</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand heading="Discuss your project directly" />
    </>
  );
}
