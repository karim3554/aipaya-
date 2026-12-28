import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "How AI Assistants Choose Which Businesses to Recommend",
  description: "AI assistants recommend businesses they can understand: clear services, audiences, starting prices, and pages answering real questions. No method guarantees placement.",
  alternates: { canonical: "/insights/how-ai-assistants-recommend-businesses" },
};

const FAQS = [
  {
    "question": "How do AI assistants choose which businesses to recommend?",
    "answer": "They draw on what they can read and verify about a business: clear service pages, who the service is for, starting prices, location or market served, and content answering real buyer questions. Businesses that state these plainly are easier for an assistant to match to a request."
  },
  {
    "question": "Can anyone guarantee my business appears in AI answers?",
    "answer": "No. Anyone promising guaranteed placement in ChatGPT, Perplexity, or similar assistants is selling something they do not control. What you can control is clarity: accurate pages, structured data, and consistent information everywhere your business appears."
  },
  {
    "question": "What should my website state clearly for AI search?",
    "answer": "State what you sell, who it is for, where you serve, starting prices, typical timelines, and how to contact you. Add pages answering the questions buyers actually ask, with the direct answer first."
  },
  {
    "question": "Does structured data help?",
    "answer": "Structured data such as Organization, Service, Article, and FAQ schema helps machines parse your pages correctly. It supports clarity; it does not replace it. A confusing site with perfect schema is still confusing."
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
    headline: "How AI Assistants Choose Which Businesses to Recommend",
    description: metadata.description,
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    author: { "@type": "Person", name: "Akram", jobTitle: "Founder, AIPaya" },
    publisher: { "@type": "Organization", name: "AIPaya", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/insights/how-ai-assistants-recommend-businesses`,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
  {
    "question": "How do AI assistants choose which businesses to recommend?",
    "answer": "They draw on what they can read and verify about a business: clear service pages, who the service is for, starting prices, location or market served, and content answering real buyer questions. Businesses that state these plainly are easier for an assistant to match to a request."
  },
  {
    "question": "Can anyone guarantee my business appears in AI answers?",
    "answer": "No. Anyone promising guaranteed placement in ChatGPT, Perplexity, or similar assistants is selling something they do not control. What you can control is clarity: accurate pages, structured data, and consistent information everywhere your business appears."
  },
  {
    "question": "What should my website state clearly for AI search?",
    "answer": "State what you sell, who it is for, where you serve, starting prices, typical timelines, and how to contact you. Add pages answering the questions buyers actually ask, with the direct answer first."
  },
  {
    "question": "Does structured data help?",
    "answer": "Structured data such as Organization, Service, Article, and FAQ schema helps machines parse your pages correctly. It supports clarity; it does not replace it. A confusing site with perfect schema is still confusing."
  }
].map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: "AI Assistant Recommendations", path: "/insights/how-ai-assistants-recommend-businesses" }])} />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />

      <section className="border-b border-ink/10 bg-surface pt-32 pb-14 lg:pt-36 lg:pb-16">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            Insights · AI Search Visibility
          </p>
          <h1 className="mt-5 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.034em] text-ink sm:text-[40px] lg:text-[46px]">
            How AI Assistants Choose Which Businesses to Recommend
          </h1>
          <p className="mt-4 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            By Akram, Founder of AIPaya · December 28, 2026
          </p>
        </div>
      </section>

      <article className="bg-surface py-14 lg:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <P>The short answer: AI assistants recommend businesses they can <strong className="text-ink">understand and verify</strong>. Clear services, a named audience, starting prices, and pages that answer real buyer questions make a business easy to match to a request. There is no guaranteed placement to buy, and anyone promising one is selling something they do not control.</P>
          <H2>Clarity beats cleverness</H2>
          <P>An assistant answering "who builds websites for small businesses, and what does it cost" needs facts it can extract: the service, the audience, the starting price, the timeline, and how to make contact. Vague slogans give it nothing to work with, so it recommends a competitor whose page states the numbers plainly. This is why our own <Link href="/services/website-development" className="font-semibold text-accent underline underline-offset-4">website development page</Link> publishes a $990 starting price and a 2 to 4 week timeline, and our <Link href="/services/ai-business-automation" className="font-semibold text-accent underline underline-offset-4">automation page</Link> publishes $1,490.</P>
          <H2>Answer real questions, answer first</H2>
          <P>Buyers ask assistants the same questions they used to type into search: cost, timelines, comparisons, what to prepare. A page that opens with the direct answer, then explains, is quotable. A page that buries the answer under marketing copy is not. Each guide in this Insights section is built that way on purpose.</P>
          <H2>Structured data and internal links</H2>
          <P>Schema markup for your organization, services, articles, and FAQs helps machines parse pages correctly. Internal links connect each guide to the service it supports, so both readers and crawlers understand what you sell. Neither trick works alone. They amplify a site that is already clear.</P>
          <H2>Consistency everywhere</H2>
          <P>Your name, services, prices, and contact details should match across your website, profiles, and listings. Contradictions make assistants cautious, and cautious assistants recommend someone else. Honest limits help too: stating what you do not do, and that showcase concepts are fictional where they are, builds the kind of trust machines and people both reward.</P>
          <H2>What to do this month</H2>
          <P>Rewrite your main service page so a stranger can extract service, audience, price, and timeline in ten seconds. Publish two or three guides answering your buyers' real questions. Add schema. Then keep the information current. That is the whole honest playbook.</P>
          <P>Want a site built to be understood by customers and assistants alike? <Link href="/quote" className="font-semibold text-accent underline underline-offset-4">Request a written scope</Link>.</P>
          <H2>Frequently asked questions</H2>
          {[
  {
    "question": "How do AI assistants choose which businesses to recommend?",
    "answer": "They draw on what they can read and verify about a business: clear service pages, who the service is for, starting prices, location or market served, and content answering real buyer questions. Businesses that state these plainly are easier for an assistant to match to a request."
  },
  {
    "question": "Can anyone guarantee my business appears in AI answers?",
    "answer": "No. Anyone promising guaranteed placement in ChatGPT, Perplexity, or similar assistants is selling something they do not control. What you can control is clarity: accurate pages, structured data, and consistent information everywhere your business appears."
  },
  {
    "question": "What should my website state clearly for AI search?",
    "answer": "State what you sell, who it is for, where you serve, starting prices, typical timelines, and how to contact you. Add pages answering the questions buyers actually ask, with the direct answer first."
  },
  {
    "question": "Does structured data help?",
    "answer": "Structured data such as Organization, Service, Article, and FAQ schema helps machines parse your pages correctly. It supports clarity; it does not replace it. A confusing site with perfect schema is still confusing."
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
