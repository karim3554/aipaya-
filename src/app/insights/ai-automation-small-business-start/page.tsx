import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "AI Automation for Small Businesses: Where to Start Without Replacing Your Team",
  description: "Start AI automation with one repetitive task: answering inquiries, following up, or moving data between tools. AIPaya automation starts at $1,490, typically 2 to 4 weeks.",
  alternates: { canonical: "/insights/ai-automation-small-business-start" },
};

const FAQS = [
  {
    "question": "Where should a small business start with AI automation?",
    "answer": "Start with one repetitive task that happens every week and has a clear right answer, such as replying to common inquiries, sending follow-ups, or copying data between tools. One small working automation teaches you more than a large plan, and it pays for itself in saved hours before you expand."
  },
  {
    "question": "Will AI automation replace my team?",
    "answer": "It should not. The practical goal is to remove copy-paste work and slow first replies so your team spends time on customers, judgment calls, and work that needs a person. Keep a human approving anything sensitive, especially prices, refunds, and complaints."
  },
  {
    "question": "How much does a first automation cost?",
    "answer": "At AIPaya, AI business automation starts at $1,490 with a typical timeline of 2 to 4 weeks. The final price depends on a written scope: which tools connect, what the automation may say or do on its own, and where a person stays in control."
  },
  {
    "question": "What should I not automate first?",
    "answer": "Do not start with anything irreversible or emotionally sensitive: final pricing decisions, refunds, legal or medical advice, or messages to unhappy customers. Automate the predictable first, measure it, then widen carefully."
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
    headline: "AI Automation for Small Businesses: Where to Start Without Replacing Your Team",
    description: metadata.description,
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    author: { "@type": "Person", name: "Akram", jobTitle: "Founder, AIPaya" },
    publisher: { "@type": "Organization", name: "AIPaya", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/insights/ai-automation-small-business-start`,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
  {
    "question": "Where should a small business start with AI automation?",
    "answer": "Start with one repetitive task that happens every week and has a clear right answer, such as replying to common inquiries, sending follow-ups, or copying data between tools. One small working automation teaches you more than a large plan, and it pays for itself in saved hours before you expand."
  },
  {
    "question": "Will AI automation replace my team?",
    "answer": "It should not. The practical goal is to remove copy-paste work and slow first replies so your team spends time on customers, judgment calls, and work that needs a person. Keep a human approving anything sensitive, especially prices, refunds, and complaints."
  },
  {
    "question": "How much does a first automation cost?",
    "answer": "At AIPaya, AI business automation starts at $1,490 with a typical timeline of 2 to 4 weeks. The final price depends on a written scope: which tools connect, what the automation may say or do on its own, and where a person stays in control."
  },
  {
    "question": "What should I not automate first?",
    "answer": "Do not start with anything irreversible or emotionally sensitive: final pricing decisions, refunds, legal or medical advice, or messages to unhappy customers. Automate the predictable first, measure it, then widen carefully."
  }
].map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: "AI Automation Start", path: "/insights/ai-automation-small-business-start" }])} />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />

      <section className="border-b border-ink/10 bg-surface pt-32 pb-14 lg:pt-36 lg:pb-16">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            Insights · AI Business Automation
          </p>
          <h1 className="mt-5 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.034em] text-ink sm:text-[40px] lg:text-[46px]">
            AI Automation for Small Businesses: Where to Start Without Replacing Your Team
          </h1>
          <p className="mt-4 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            By Akram, Founder of AIPaya · December 28, 2026
          </p>
        </div>
      </section>

      <article className="bg-surface py-14 lg:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <P>The short answer: start with <strong className="text-ink">one repetitive task</strong> that happens every week, not with a grand AI transformation. For most small businesses that means answering common inquiries faster, following up automatically, or stopping manual copying between tools. At AIPaya, <Link href="/services/ai-business-automation" className="font-semibold text-accent underline underline-offset-4">AI business automation</Link> starts at $1,490 with a typical timeline of 2 to 4 weeks, scoped in writing before work begins.</P>
          <H2>Three tasks worth automating first</H2>
          <P><strong className="text-ink">First replies to inquiries.</strong> A customer who asks about price, availability, or opening hours at 9pm should not wait until tomorrow morning. An assistant grounded in your real services and prices can answer the common questions instantly and hand the conversation to you when it gets specific. Speed here is not a gimmick. The first business to reply usually gets the job.</P>
          <P><strong className="text-ink">Follow-ups that never happen.</strong> Quotes sent and never chased, appointments never confirmed, old customers never contacted again. A scheduled follow-up sequence does this politely and consistently, and stops the moment a person replies.</P>
          <P><strong className="text-ink">Moving data between tools.</strong> Copying a form submission into a spreadsheet, then into your CRM, then into an invoice is pure waste. Connecting those steps removes errors as well as minutes.</P>
          <H2>What not to automate first</H2>
          <P>Keep people in charge of anything irreversible or sensitive: final prices on unusual jobs, refunds, complaints, and advice where a wrong answer causes real harm. A good first automation knows its limits and escalates instead of guessing. If a vendor cannot explain exactly where the human stays in control, do not buy.</P>
          <H2>Measure the time before you spend</H2>
          <P>For one week, note how many times the task happens and how long each round takes, including the interruptions. Ten inquiries a week at ten minutes each is over eighty hours a year, before counting the customers lost to slow replies. That number tells you whether automation is worth it and gives you a baseline to check the result against.</P>
          <H2>Start with a pilot, then expand</H2>
          <P>Pick one task, automate it properly, and run it for a few weeks with a person reviewing the output. If it saves time and customers respond well, expand to the next task. This is how automation earns trust inside a small team instead of arriving as a threat to their jobs.</P>
          <P>Want a practical first step scoped honestly? <Link href="/quote" className="font-semibold text-accent underline underline-offset-4">Request a written scope</Link> or read more about our <Link href="/services/ai-business-automation" className="font-semibold text-accent underline underline-offset-4">AI automation service</Link>. If your budget is below the starting price, talk to us anyway and we will look for a smaller starting point.</P>
          <H2>Frequently asked questions</H2>
          {[
  {
    "question": "Where should a small business start with AI automation?",
    "answer": "Start with one repetitive task that happens every week and has a clear right answer, such as replying to common inquiries, sending follow-ups, or copying data between tools. One small working automation teaches you more than a large plan, and it pays for itself in saved hours before you expand."
  },
  {
    "question": "Will AI automation replace my team?",
    "answer": "It should not. The practical goal is to remove copy-paste work and slow first replies so your team spends time on customers, judgment calls, and work that needs a person. Keep a human approving anything sensitive, especially prices, refunds, and complaints."
  },
  {
    "question": "How much does a first automation cost?",
    "answer": "At AIPaya, AI business automation starts at $1,490 with a typical timeline of 2 to 4 weeks. The final price depends on a written scope: which tools connect, what the automation may say or do on its own, and where a person stays in control."
  },
  {
    "question": "What should I not automate first?",
    "answer": "Do not start with anything irreversible or emotionally sensitive: final pricing decisions, refunds, legal or medical advice, or messages to unhappy customers. Automate the predictable first, measure it, then widen carefully."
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
