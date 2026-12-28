import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "Website or Web Application: Which One Does Your Business Actually Need?",
  description: "A website informs and brings inquiries; a web application has accounts, dashboards, and data. AIPaya websites start at $990, web applications at $4,900.",
  alternates: { canonical: "/insights/website-vs-web-application" },
};

const FAQS = [
  {
    "question": "What is the difference between a website and a web application?",
    "answer": "A website mainly informs visitors and turns them into inquiries: services, prices, proof, and a contact path. A web application does work: user accounts, dashboards, bookings, payments, stored data, and rules that differ per user. If people log in and the system remembers them, it is an application."
  },
  {
    "question": "How do I know a website is enough?",
    "answer": "A website is enough when your goal is to be found, be trusted, and be contacted. If customers can complete their journey by calling, messaging, or sending a form, you do not need accounts or a database yet."
  },
  {
    "question": "When do I need a web application?",
    "answer": "You need one when the product itself is the software: customer portals, booking systems with real availability, internal dashboards, marketplaces, or anything where different users see different data and the system enforces rules."
  },
  {
    "question": "Can I start with a website and upgrade later?",
    "answer": "Yes, and it is often the smart order. A strong website proves demand and brings revenue first. The application can then be built around real usage instead of guesses, reusing your brand and content."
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
    headline: "Website or Web Application: Which One Does Your Business Actually Need?",
    description: metadata.description,
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    author: { "@type": "Person", name: "Akram", jobTitle: "Founder, AIPaya" },
    publisher: { "@type": "Organization", name: "AIPaya", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/insights/website-vs-web-application`,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
  {
    "question": "What is the difference between a website and a web application?",
    "answer": "A website mainly informs visitors and turns them into inquiries: services, prices, proof, and a contact path. A web application does work: user accounts, dashboards, bookings, payments, stored data, and rules that differ per user. If people log in and the system remembers them, it is an application."
  },
  {
    "question": "How do I know a website is enough?",
    "answer": "A website is enough when your goal is to be found, be trusted, and be contacted. If customers can complete their journey by calling, messaging, or sending a form, you do not need accounts or a database yet."
  },
  {
    "question": "When do I need a web application?",
    "answer": "You need one when the product itself is the software: customer portals, booking systems with real availability, internal dashboards, marketplaces, or anything where different users see different data and the system enforces rules."
  },
  {
    "question": "Can I start with a website and upgrade later?",
    "answer": "Yes, and it is often the smart order. A strong website proves demand and brings revenue first. The application can then be built around real usage instead of guesses, reusing your brand and content."
  }
].map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }, { name: "Website vs Web Application", path: "/insights/website-vs-web-application" }])} />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />

      <section className="border-b border-ink/10 bg-surface pt-32 pb-14 lg:pt-36 lg:pb-16">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            Insights · Web Development
          </p>
          <h1 className="mt-5 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.034em] text-ink sm:text-[40px] lg:text-[46px]">
            Website or Web Application: Which One Does Your Business Actually Need?
          </h1>
          <p className="mt-4 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            By Akram, Founder of AIPaya · December 28, 2026
          </p>
        </div>
      </section>

      <article className="bg-surface py-14 lg:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <P>The short answer: if people need to <strong className="text-ink">find you, trust you, and contact you</strong>, you need a website. If people need to <strong className="text-ink">log in and do work</strong> inside your system, you need a web application. At AIPaya, <Link href="/services/website-development" className="font-semibold text-accent underline underline-offset-4">website design and development</Link> starts at $990, while <Link href="/services/web-application-development" className="font-semibold text-accent underline underline-offset-4">web application development</Link> starts at $4,900, because the second carries accounts, data, and ongoing responsibility.</P>
          <H2>The practical difference</H2>
          <P>A website is a public face. Pages explain services, show proof, answer questions, and lead to a call, a message, or a form. It must load fast, rank in search, and convince on a phone screen.</P>
          <P>A web application is a working tool. Customers or staff log in, see their own data, book, pay, upload, approve, and track. Behind it sits a database, permissions, security, and maintenance. That machinery is exactly what you pay for, and exactly what you should not buy before you need it.</P>
          <H2>Signs a website is enough</H2>
          <P>Your customers decide by talking to you. Your offer fits on service pages with starting prices. Bookings happen by phone or message without real-time availability. Nothing needs to be stored per customer. In that case, money spent on an application is money not spent on being found and trusted.</P>
          <H2>Signs you need an application</H2>
          <P>Different users must see different information. Availability, inventory, or status changes in real time. Staff drown in spreadsheets that several people edit. Customers ask to track their order, booking, or documents online. Those are application problems, and a website with a form will only paper over them.</P>
          <H2>Start smaller, then expand</H2>
          <P>Many businesses do best in two phases: a lead-generating website first, then the application once demand is proven and the workflow is clear. You learn what customers actually ask for, and the application gets built around evidence instead of a feature list written in the dark.</P>
          <P>Not sure which side you are on? <Link href="/quote" className="font-semibold text-accent underline underline-offset-4">Request a written scope</Link> and we will tell you plainly, including when the cheaper answer is the right one.</P>
          <H2>Frequently asked questions</H2>
          {[
  {
    "question": "What is the difference between a website and a web application?",
    "answer": "A website mainly informs visitors and turns them into inquiries: services, prices, proof, and a contact path. A web application does work: user accounts, dashboards, bookings, payments, stored data, and rules that differ per user. If people log in and the system remembers them, it is an application."
  },
  {
    "question": "How do I know a website is enough?",
    "answer": "A website is enough when your goal is to be found, be trusted, and be contacted. If customers can complete their journey by calling, messaging, or sending a form, you do not need accounts or a database yet."
  },
  {
    "question": "When do I need a web application?",
    "answer": "You need one when the product itself is the software: customer portals, booking systems with real availability, internal dashboards, marketplaces, or anything where different users see different data and the system enforces rules."
  },
  {
    "question": "Can I start with a website and upgrade later?",
    "answer": "Yes, and it is often the smart order. A strong website proves demand and brings revenue first. The application can then be built around real usage instead of guesses, reusing your brand and content."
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
