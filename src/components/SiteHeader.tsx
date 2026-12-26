"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { SERVICES } from "@/data/services";
import { getServiceTheme } from "@/data/serviceThemes";
import { BrandMark } from "./BrandMark";
import { MagneticCtaButton } from "./MagneticCtaButton";

const PRIMARY_LINKS = [
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setProgress(Math.max(0, Math.min(1, y / max)));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const homeActive = pathname === "/";
  const servicesActive =
    pathname === "/services" || pathname.startsWith("/services/");

  return (
    <>
      <header
        className={`site-header hero-header-enter fixed inset-x-0 top-0 z-50 flex items-center transition-[height,background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrolled
            ? "h-[68px] border-b border-[#2447F9]/30 bg-[#FAF7F2]/88 shadow-[0_14px_34px_-18px_rgba(17,19,24,0.22)] backdrop-blur-xl"
            : "h-[82px] border-b border-[#111318]/8 bg-[#FAF7F2]/88 bg-header-grid shadow-none backdrop-blur-[2px]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1420px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Clean Reference Brand Lockup */}
          <Link
            href="/"
            aria-label="AIPaya home"
            className="group relative z-10 inline-flex shrink-0 cursor-pointer items-center gap-2.5 text-[#111318]"
            onClick={() => {
              setMenuOpen(false);
              setServicesOpen(false);
              if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <BrandMark
              variant="dark"
              idSuffix="header-bar"
              className="h-9 w-9 transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span className="font-display text-[26px] font-bold tracking-[-0.036em] text-[#111318]">
              AIPaya
            </span>
          </Link>

          {/* Exact 5 Navigation Items: Home, Services, About, FAQ, Contact */}
          <nav
            className="hidden items-center gap-4 lg:flex"
            aria-label="Primary navigation"
          >
            <Link
              href="/"
              aria-current={homeActive ? "page" : undefined}
              className={`relative px-3.5 py-2 text-[16.5px] tracking-[-0.01em] transition-colors motion-reduce:transition-none ${
                homeActive
                  ? "font-bold text-[#2447F9]"
                  : "font-semibold text-[#2E3442] hover:text-[#2447F9]"
              }`}
            >
              Home
              {homeActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-[#2447F9]"
                />
              )}
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                href="/services"
                onFocus={() => setServicesOpen(true)}
                aria-current={servicesActive ? "page" : undefined}
                className={`relative inline-flex items-center gap-1 px-3.5 py-2 text-[16.5px] tracking-[-0.01em] transition-colors motion-reduce:transition-none ${
                  servicesActive
                    ? "font-bold text-[#2447F9]"
                    : "font-semibold text-[#2E3442] hover:text-[#2447F9]"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                    servicesOpen ? "rotate-180 text-[#2447F9]" : "opacity-75"
                  }`}
                  aria-hidden="true"
                />
                {servicesActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-[#2447F9]"
                  />
                )}
              </Link>

              <div
                className={`absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3 transition-all duration-200 motion-reduce:transition-none ${
                  servicesOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-1.5 opacity-0"
                }`}
              >
                <div className="overflow-hidden rounded-[14px] border border-[#111318]/12 bg-[#FAF7F2] shadow-[0_28px_64px_-22px_rgba(17,19,24,0.24)]">
                  <div className="flex items-center justify-between border-b border-[#111318]/8 bg-[#F4F0E7] px-5 py-3">
                    <span className="text-[12.5px] font-semibold text-[#3E4350]">
                      Five Core AIPaya Disciplines
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#2447F9] hover:underline"
                    >
                      Overview
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 divide-x divide-y divide-[#111318]/8">
                    {SERVICES.map((service, i) => {
                      const theme = getServiceTheme(service.slug);
                      return (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={() => setServicesOpen(false)}
                          className={`group/item flex items-start gap-3.5 p-4 ${i === SERVICES.length - 1 ? "col-span-2" : ""} transition-colors hover:bg-[#F2ECE0] motion-reduce:transition-none`}
                        >
                          <span
                            style={{ backgroundColor: theme.surfaceBlock }}
                            className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] font-mono text-[11px] font-bold text-white"
                          >
                            {service.number}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-display text-[14.5px] font-bold tracking-tight text-[#111318] group-hover/item:text-[#2447F9]">
                              {service.shortTitle}
                            </span>
                            <span className="mt-0.5 block text-[12.5px] leading-snug text-[#4A4F5D]">
                              {theme.disciplineTag}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {PRIMARY_LINKS.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3.5 py-2 text-[16.5px] tracking-[-0.01em] transition-colors motion-reduce:transition-none ${
                    active
                      ? "font-bold text-[#2447F9]"
                      : "font-semibold text-[#2E3442] hover:text-[#2447F9]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-[#2447F9]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Pill-Shaped Charcoal CTA matching reference */}
          <div className="hidden items-center lg:flex">
            <MagneticCtaButton
              href="/quote"
              className={`group inline-flex items-center rounded-full bg-[#111318] px-7 text-[15.5px] font-semibold tracking-[-0.01em] text-white shadow-[0_12px_26px_-12px_rgba(17,19,24,0.45)] transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#2447F9] motion-reduce:transition-none ${
                scrolled ? "h-[44px]" : "h-[50px]"
              }`}
            >
              <span>Start a Project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                aria-hidden="true"
              />
            </MagneticCtaButton>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111318]/16 bg-[#FAF7F2] text-[#111318] transition-colors hover:border-[#2447F9] motion-reduce:transition-none lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]"
          aria-hidden="true"
        >
          <div
            className="h-full origin-left bg-[#2447F9] transition-opacity duration-300 will-change-transform motion-reduce:transition-none"
            style={{
              transform: `scaleX(${progress.toFixed(4)})`,
              opacity: scrolled ? 0.95 : 0,
            }}
          />
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[55] bg-[#111318]/45 backdrop-blur-xs transition-opacity duration-300 motion-reduce:transition-none lg:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 right-0 z-[60] flex w-[min(368px,90vw)] flex-col overflow-y-auto border-l border-[#111318]/14 bg-[#FAF7F2] px-6 py-6 text-[#111318] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen || undefined}
      >
        <div className="flex items-center justify-between border-b border-[#111318]/10 pb-4">
          <Link
            href="/"
            aria-label="AIPaya home"
            onClick={() => {
              setMenuOpen(false);
              if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex cursor-pointer items-center gap-2 font-display text-lg font-bold tracking-tight"
          >
            <BrandMark variant="dark" idSuffix="mobile-drawer" className="h-8 w-8" />
            AIPaya
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111318]/16 bg-white"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-5 flex flex-col gap-1">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            aria-current={homeActive ? "page" : undefined}
            className={`rounded-[8px] px-3 py-2.5 font-display text-[16px] font-bold transition-colors motion-reduce:transition-none ${
              homeActive
                ? "bg-[#2447F9]/8 text-[#2447F9]"
                : "hover:bg-[#111318]/5"
            }`}
          >
            Home
          </Link>
          <Link
            href="/services"
            onClick={() => setMenuOpen(false)}
            aria-current={pathname === "/services" ? "page" : undefined}
            className={`rounded-[8px] px-3 py-2.5 font-display text-[16px] font-bold transition-colors motion-reduce:transition-none ${
              pathname === "/services"
                ? "bg-[#2447F9]/8 text-[#2447F9]"
                : "hover:bg-[#111318]/5"
            }`}
          >
            All Services
          </Link>

          <div className="my-1.5 ml-3 space-y-1 border-l-2 border-[#111318]/12 pl-3.5">
            {SERVICES.map((s) => {
              const theme = getServiceTheme(s.slug);
              const serviceHref = `/services/${s.slug}`;
              const serviceActive = pathname === serviceHref;
              return (
                <Link
                  key={s.slug}
                  href={serviceHref}
                  onClick={() => setMenuOpen(false)}
                  aria-current={serviceActive ? "page" : undefined}
                  className={`flex items-center gap-2.5 rounded-[6px] px-2 py-2 text-[14px] font-semibold transition-colors motion-reduce:transition-none ${
                    serviceActive
                      ? "bg-[#2447F9]/8 text-[#2447F9]"
                      : "text-[#363B47] hover:text-[#2447F9]"
                  }`}
                >
                  <span
                    style={{ backgroundColor: theme.surfaceBlock }}
                    className="h-2 w-2 shrink-0 rounded-[2px]"
                  />
                  <span>{s.shortTitle}</span>
                </Link>
              );
            })}
          </div>

          {PRIMARY_LINKS.map((l) => {
            const active =
              pathname === l.href || pathname.startsWith(`${l.href}/`);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`rounded-[8px] px-3 py-2.5 font-display text-[16px] font-bold transition-colors motion-reduce:transition-none ${
                  active
                    ? "bg-[#2447F9]/8 text-[#2447F9]"
                    : "hover:bg-[#111318]/5"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-[#111318]/12 pt-5">
          <Link
            href="/quote"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#111318] px-6 text-[14.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#2447F9] motion-reduce:transition-none"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </aside>
    </>
  );
}
