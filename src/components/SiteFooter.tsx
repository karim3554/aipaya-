"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { getConfiguredSocials, SITE_CONFIG } from "@/config/site";
import { BrandMark } from "./BrandMark";
import { WHATSAPP_URL } from "./FounderNote";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const configuredSocials = getConfiguredSocials();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-obsidian text-white">
      {/* Subtle top rim highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/35 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-16 pb-24 sm:px-8 lg:pt-24 lg:pb-12">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column: Larger, Clearer AIPaya Mark */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="AIPaya home" onClick={() => { if (window.location.pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" }); }} className="group inline-flex cursor-pointer items-center gap-3.5 text-white">
              <BrandMark
                variant="light"
                className="h-11 w-11 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-display text-[28px] font-bold tracking-[-0.035em] sm:text-[32px]">
                AIPaya
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[15.5px] leading-[1.68] text-white/74">
              Digital development and creative technology agency building custom websites and web or mobile applications alongside desktop software with AI automation production
            </p>
            {SITE_CONFIG.contactEmail && (
              <p className="mt-4 text-[14px] text-white/80">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="underline underline-offset-4 hover:text-accent-soft"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#93C5FD] transition-colors hover:text-white"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#0F8C79] px-5 text-[13.5px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(15,140,121,0.5)] transition-colors hover:bg-[#10B981] motion-reduce:transition-none"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11.5px] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
              Services
            </h2>
            <ul className="mt-5 space-y-3 text-[15px] text-white/76">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Agency Column */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11.5px] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
              Agency
            </h2>
            <ul className="mt-5 space-y-3 text-[15px] text-white/76">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-white">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About AIPaya
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/quote" className="transition-colors hover:text-white">
                  Get a Quick Estimate
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect and Legal Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11.5px] font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
              Connect and Legal
            </h2>
            {configuredSocials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {configuredSocials.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-[4px] border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[12.5px] font-medium text-white/85 transition-colors hover:border-[#93C5FD] hover:text-white"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}

            <ul className="mt-5 space-y-3 text-[15px] text-white/76">
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="transition-colors hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a href="/engagement.md" className="transition-colors hover:text-white">
                  Engagement Guide
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Refined Gradient Hairline Divider */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-white/18 to-transparent"
        />

        {/* Copyright Row */}
        <div className="flex flex-col gap-3 pt-8 text-[13.5px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} AIPaya {SITE_CONFIG.domain} All rights reserved
          </p>
          <p>Websites and applications with AI automation</p>
        </div>
      </div>

      {/* Monumental Translucent AIPaya Signature Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mt-4 flex w-full select-none justify-center overflow-hidden px-4 pb-2 sm:-mt-8 lg:-mt-12"
      >
        <span className="monument-heading block text-center text-[clamp(4.6rem,18.5vw,15.5rem)] leading-[0.86] tracking-[-0.04em] text-white/[0.042]">
          AIPaya
        </span>
      </div>
    </footer>
  );
}
