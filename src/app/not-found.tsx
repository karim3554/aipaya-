import Link from "next/link";
import { ArrowRight, Compass, Home, Layers, MessageSquare } from "lucide-react";

export default function NotFound() {
  return (
    <section
      className="relative flex min-h-[calc(100vh-120px)] items-center overflow-hidden border-b border-ink/10 pt-32 pb-24 lg:pt-40 lg:pb-32"
      style={{
        background: "linear-gradient(155deg, #FAF8F3 0%, #F4F1EA 62%, #EEF2FF 100%)",
      }}
    >
      {/* Subtle architectural dot grid, cobalt ambient glow & hairlines */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="bg-intro-dot-grid absolute inset-0 opacity-80" />
        <div className="absolute -top-28 -right-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(36,71,249,0.09)_0%,rgba(36,71,249,0)_70%)]" />
        <div className="absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(36,71,249,0.065)_0%,rgba(36,71,249,0)_70%)]" />
        <div className="absolute inset-x-0 top-24 h-px bg-ink/[0.05]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#2447F9]/20 bg-white/80 px-3.5 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] backdrop-blur-sm">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Error 404
          </p>

          <p
            aria-hidden="true"
            className="monument-heading mt-4 select-none text-[clamp(5.2rem,18vw,10.5rem)] leading-[0.94] tracking-[-0.04em] text-[#2447F9]"
          >
            404
          </p>

          <h1 className="mt-2 font-display text-[34px] font-bold leading-[1.06] tracking-[-0.036em] text-ink sm:text-[46px] lg:text-[52px]">
            Page not found
          </h1>

          <p className="mx-auto mt-4 max-w-[52ch] text-[16.5px] leading-[1.65] text-ink-muted sm:text-[18px]">
            The page you requested may have moved, been renamed, or no longer exists. Use the links below to return to the homepage, explore our six core services, or start a project conversation.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className="btn-studio group inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-obsidian px-6 text-[14.5px] font-semibold text-white hover:bg-accent"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              href="/quote"
              className="btn-studio group inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-[#2447F9] px-6 text-[14.5px] font-semibold text-white hover:bg-[#1A38D8]"
            >
              Get a Project Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3.5 text-left sm:grid-cols-2">
            <Link
              href="/services"
              className="group flex items-center justify-between gap-4 rounded-[12px] border border-ink/10 bg-white/85 p-5 shadow-[0_10px_28px_-22px_rgba(17,19,24,0.18)] backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#2447F9]/35 hover:bg-white hover:shadow-[0_16px_34px_-20px_rgba(36,71,249,0.2)] motion-reduce:transition-none"
            >
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#2447F9]/15 bg-[#2447F9]/[0.07] text-[#2447F9]">
                  <Layers className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-display text-[16.5px] font-bold text-ink transition-colors group-hover:text-[#2447F9]">
                    All Services
                  </span>
                  <span className="block text-[13.5px] text-ink-muted">
                    Explore websites, apps, AI &amp; video
                  </span>
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-[#2447F9]"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/contact"
              className="group flex items-center justify-between gap-4 rounded-[12px] border border-ink/10 bg-white/85 p-5 shadow-[0_10px_28px_-22px_rgba(17,19,24,0.18)] backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#2447F9]/35 hover:bg-white hover:shadow-[0_16px_34px_-20px_rgba(36,71,249,0.2)] motion-reduce:transition-none"
            >
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#2447F9]/15 bg-[#2447F9]/[0.07] text-[#2447F9]">
                  <MessageSquare className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-display text-[16.5px] font-bold text-ink transition-colors group-hover:text-[#2447F9]">
                    Contact AIPaya
                  </span>
                  <span className="block text-[13.5px] text-ink-muted">
                    Send a direct message to our team
                  </span>
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-[#2447F9]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
