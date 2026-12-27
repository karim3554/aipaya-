import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "How Much Does a Small Business Website Cost in 2026?",
  description:
    "A small business website in 2026 typically starts around $990 for a focused lead-generating site. Here is what drives the price, what to budget yearly, and what to ask before you pay.",
  alternates: { canonical: "/insights/small-business-website-cost" },
};

const FAQS = [
  {
    question: "How much does a small business website cost in 2026?",
    answer:
      "A focused website designed to bring in inquiries typically starts around $990 with a small studio, and rises with page count, booking or payment features, custom copy and photography, and extra languages. At AIPaya, website design and development starts at $990 with a typical timeline of 2 to 4 weeks, and the final price depends on a written scope agreed before work starts.",
  },
  {
    question: "What ongoing costs should I budget for after launch?",
    answer:
      "Plan for a domain name, hosting, and occasional maintenance or content updates. These are usually modest compared with the build itself, but ask any agency to list them in writing so there are no surprises in year two.",
  },
  {
    question: "Is a cheap template site enough for a small business?",
    answer:
      "A template can work if your only goal is to exist online. If the website needs to bring you clients, the difference is usually in structure: clear services, local search visibility, fast loading, and an obvious way to contact you on every page. That is what you are paying for in a professional build.",
  },
  {
    question: "What if my budget is below the starting price?",
    answer:
      "Talk to us anyway. A smaller first phase, such as one strong page with your services and contact options, is often a practical starting point, and the site can grow from there.",
  },
];

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 font-display text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[28px]">{children}</h2>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-[16.5px] leading-[1.75] text-ink-muted">{children}</p>;
}

export default function ArticlePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How Much Does a Small Business Website Cost in 2026?",
    description: metadata.description,
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    author: { "@type": "Person", name: "Akram", jobTitle: "Founder, AIPaya" },
    publisher: { "@type": "Organization", name: "AIPaya", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/insights/small-business-website-cost`,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: "Small Business Website Cost", path: "/insights/small-business-website-cost" }])} />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />

      <section className="border-b border-ink/10 bg-surface pt-32 pb-14 lg:pt-36 lg:pb-16">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            Insights · Website Development
          </p>
          <h1 className="mt-5 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.034em] text-ink sm:text-[40px] lg:text-[46px]">
            How Much Does a Small Business Website Cost in 2026?
          </h1>
          <p className="mt-4 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            By Akram, Founder of AIPaya · December 27, 2026
          </p>
        </div>
      </section>

      <article className="bg-surface py-14 lg:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <P>
            The short answer: a focused website built to bring in inquiries typically starts around <strong className="text-ink">$990</strong> with a small studio in 2026, and the price rises from there based on what the site has to do. At AIPaya,{" "}
            <Link href="/services/website-development" className="font-semibold text-accent underline underline-offset-4">website design and development</Link>{" "}
            starts at $990 with a typical timeline of 2 to 4 weeks. The final number always depends on a written scope agreed before work begins, so you know what you are paying for before you commit.
          </P>
          <P>
            The wide range you see online, from a few hundred dollars to tens of thousands, is not really about the same product. Below is what actually moves the price, so you can compare quotes fairly.
          </P>

          <H2>What actually drives the price</H2>
          <P><strong className="text-ink">Number of pages and depth of content.</strong> A five page site with clear services is a different job from twenty pages with location pages, case studies, and a blog. More pages mean more design, more writing, and more testing.</P>
          <P><strong className="text-ink">Features that do work for you.</strong> Online booking, payments, quote calculators, customer accounts, and integrations with your CRM or calendar all add development time. A contact form is simple. A booking system that sends reminders and syncs with your schedule is not.</P>
          <P><strong className="text-ink">Copywriting and photography.</strong> If you arrive with final text and real photos of your work, the build is faster and cheaper. If the agency writes everything and sources or shoots imagery, that is skilled time you are buying, and it usually shows in how well the site converts.</P>
          <P><strong className="text-ink">Languages and markets.</strong> Each extra language is not just translation. Layout, search visibility, and testing multiply with it.</P>
          <P><strong className="text-ink">Design ambition.</strong> A clean, fast, professional site and a heavily animated award style site are both legitimate choices. They are not the same budget, and for most small businesses the first one earns its money back sooner.</P>

          <H2>A brochure site is not a lead generating site</H2>
          <P>
            Many cheap websites fail for a simple reason: they describe the business but never make the next step obvious. A site that brings clients is structured around one job. A visitor should understand what you do, who it is for, why they can trust you, and how to reach you, within seconds and on a phone.
          </P>
          <P>
            That structure includes clear service pages written around what customers actually search for, local search basics so nearby buyers find you, fast loading, and a contact option that is visible on every page, whether that is a form, a call button, or a WhatsApp button. None of this is decoration. It is the difference between a website that exists and a website that works.
          </P>

          <H2>The costs after launch</H2>
          <P>
            Budget for three ongoing items: your domain name, hosting, and occasional maintenance or content updates. Together they are usually modest next to the build cost, but they are real, and any honest quote lists them in writing. Ask who owns the domain and the code. You should. Full code ownership and a written scope before starting are standard at AIPaya, and they should be standard everywhere.
          </P>

          <H2>Questions to ask any agency before you pay</H2>
          <P>What exactly is included, page by page and feature by feature, in writing?</P>
          <P>Who owns the domain, the website, and the source code when we finish?</P>
          <P>What will I pay each year after launch, and for what?</P>
          <P>How will customers contact me from the site, and how will I know it is working?</P>
          <P>What happens if I want a smaller first phase now and more later?</P>
          <P>
            A good agency answers these directly, with numbers. Vague answers here usually become expensive surprises later.
          </P>

          <H2>Where to start if the budget is tight</H2>
          <P>
            Start smaller, not weaker. One strong page with your services, your area, proof of your work, and an obvious contact path beats ten thin pages. From there, add service pages, booking, or automation as revenue allows. If your budget is below our starting price, talk to us anyway. We are happy to listen and find a practical starting point.
          </P>
          <P>
            Ready to see what your site would cost?{" "}
            <Link href="/quote" className="font-semibold text-accent underline underline-offset-4">Request a written scope</Link>{" "}
            or read more about our{" "}
            <Link href="/services/website-development" className="font-semibold text-accent underline underline-offset-4">website development service</Link>.
          </P>

          <H2>Frequently asked questions</H2>
          {FAQS.map((f) => (
            <div key={f.question} className="mt-6">
              <h3 className="font-display text-[18px] font-bold text-ink">{f.question}</h3>
              <P>{f.answer}</P>
            </div>
          ))}
        </div>
      </article>

      <CtaBand heading="Get a written scope for your website" />
    </>
  );
}
