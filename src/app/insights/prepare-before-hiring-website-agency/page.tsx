import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "What to Prepare Before Hiring a Website Agency",
  description: "Prepare one goal, real photos and text, examples you like, and a decision maker before hiring a website agency. It saves weeks and protects your budget.",
  alternates: { canonical: "/insights/prepare-before-hiring-website-agency" },
};

const FAQS = [
  {
    "question": "What should I prepare before hiring a website agency?",
    "answer": "Prepare five things: the one main goal of the site, two or three examples you like and why, your real text and photos, the services and areas you want to sell, and one person who can approve decisions. With those ready, a focused site can move in weeks instead of months."
  },
  {
    "question": "Do I need all my text written before starting?",
    "answer": "Final text helps, but a honest draft is enough to start. What slows projects down is not rough text, it is missing decisions: which services, which prices to show, and who approves. A good agency helps you sharpen the words."
  },
  {
    "question": "How do I spot a weak agency before paying?",
    "answer": "Warning signs: no written scope, no clear answer on who owns the domain and code, prices with no explanation of what is included, and promises of guaranteed search rankings. Honest agencies explain trade-offs and put numbers in writing."
  },
  {
    "question": "Who should be involved from my side?",
    "answer": "One decision maker with authority to approve, plus whoever knows your customers best. Committees of five approving every headline are the most common reason small website projects stall."
  }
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
    headline: "What to Prepare Before Hiring a Website Agency",
    description: metadata.description,
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    author: { "@type": "Person", name: "Akram", jobTitle: "Founder, AIPaya" },
    publisher: { "@type": "Organization", name: "AIPaya", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/insights/prepare-before-hiring-website-agency`,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
  {
    "question": "What should I prepare before hiring a website agency?",
    "answer": "Prepare five things: the one main goal of the site, two or three examples you like and why, your real text and photos, the services and areas you want to sell, and one person who can approve decisions. With those ready, a focused site can move in weeks instead of months."
  },
  {
    "question": "Do I need all my text written before starting?",
    "answer": "Final text helps, but a honest draft is enough to start. What slows projects down is not rough text, it is missing decisions: which services, which prices to show, and who approves. A good agency helps you sharpen the words."
  },
  {
    "question": "How do I spot a weak agency before paying?",
    "answer": "Warning signs: no written scope, no clear answer on who owns the domain and code, prices with no explanation of what is included, and promises of guaranteed search rankings. Honest agencies explain trade-offs and put numbers in writing."
  },
  {
    "question": "Who should be involved from my side?",
    "answer": "One decision maker with authority to approve, plus whoever knows your customers best. Committees of five approving every headline are the most common reason small website projects stall."
  }
].map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: "Before Hiring an Agency", path: "/insights/prepare-before-hiring-website-agency" }])} />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />

      <section className="border-b border-ink/10 bg-surface pt-32 pb-14 lg:pt-36 lg:pb-16">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            Insights · Website Development
          </p>
          <h1 className="mt-5 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.034em] text-ink sm:text-[40px] lg:text-[46px]">
            What to Prepare Before Hiring a Website Agency
          </h1>
          <p className="mt-4 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            By Akram, Founder of AIPaya · December 28, 2026
          </p>
        </div>
      </section>

      <article className="bg-surface py-14 lg:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <P>The short answer: prepare <strong className="text-ink">one goal, real content, examples you like, and one decision maker</strong>. That is most of what separates a website finished in weeks from one that drags for months. At AIPaya, <Link href="/services/website-development" className="font-semibold text-accent underline underline-offset-4">website design and development</Link> starts at $990 with a typical timeline of 2 to 4 weeks, and prepared clients are how that timeline stays real.</P>
          <H2>Name the one job of the website</H2>
          <P>Calls from nearby customers, quote requests, bookings, online sales: pick the main one. A site built for one clear job makes every later decision easier, from page structure to what goes on the home page. Secondary goals can exist, but they queue behind the first.</P>
          <H2>Bring examples, and say why</H2>
          <P>Two or three websites you like, with one sentence each on what works for you: the clarity, the photos, the booking flow, the tone. This communicates taste faster than any questionnaire and prevents the most expensive outcome, a finished site you simply do not like.</P>
          <H2>Gather real text and real photos</H2>
          <P>Your services in plain words, the areas you serve, starting prices if you show them, and real photos of your work, team, or premises. Real material builds trust that stock imagery cannot, and having it ready removes the most common cause of delay. Rough drafts are fine. Missing decisions are the problem, not rough sentences.</P>
          <H2>Decide who decides</H2>
          <P>Name one person who approves design, text, and launch. Others can advise, but one voice signs off. Projects rarely stall on technology. They stall waiting for five people to agree on a headline.</P>
          <H2>Questions that reveal a weak agency</H2>
          <P>Ask what exactly is included, page by page, in writing. Ask who owns the domain, the website, and the source code. Ask what you pay each year after launch. Ask how customers will contact you and how you will know it works. Vague answers, guaranteed rankings, or pressure to pay everything upfront are reasons to walk away.</P>
          <P>Ready when you are: <Link href="/quote" className="font-semibold text-accent underline underline-offset-4">request a written scope</Link>, or check our <Link href="/faq" className="font-semibold text-accent underline underline-offset-4">frequently asked questions</Link> first. If your budget is below the starting price, talk to us anyway.</P>
          <H2>Frequently asked questions</H2>
          {[
  {
    "question": "What should I prepare before hiring a website agency?",
    "answer": "Prepare five things: the one main goal of the site, two or three examples you like and why, your real text and photos, the services and areas you want to sell, and one person who can approve decisions. With those ready, a focused site can move in weeks instead of months."
  },
  {
    "question": "Do I need all my text written before starting?",
    "answer": "Final text helps, but a honest draft is enough to start. What slows projects down is not rough text, it is missing decisions: which services, which prices to show, and who approves. A good agency helps you sharpen the words."
  },
  {
    "question": "How do I spot a weak agency before paying?",
    "answer": "Warning signs: no written scope, no clear answer on who owns the domain and code, prices with no explanation of what is included, and promises of guaranteed search rankings. Honest agencies explain trade-offs and put numbers in writing."
  },
  {
    "question": "Who should be involved from my side?",
    "answer": "One decision maker with authority to approve, plus whoever knows your customers best. Committees of five approving every headline are the most common reason small website projects stall."
  }
].map((f) => (
            <div key={f.question} className="mt-6">
              <h3 className="font-display text-[18px] font-bold text-ink">{f.question}</h3>
              <P>{f.answer}</P>
            </div>
          ))}
        </div>
      </article>

      <CtaBand heading="Discuss your project directly" />
    </>
  );
}
