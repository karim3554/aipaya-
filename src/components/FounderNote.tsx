import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";

export const WHATSAPP_URL = "https://wa.me/213793115371";

export function FounderNote({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-label="Founder"
      className={`border-y border-ink/10 bg-[#FAF8F3] ${
        compact ? "py-14 lg:py-18" : "py-18 lg:py-24"
      }`}
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <Reveal variant="up">
          <div className="mx-auto flex max-w-[1160px] flex-col items-start gap-7 rounded-[24px] border border-ink/10 bg-white/95 p-7 shadow-[0_18px_44px_-26px_rgba(12,18,32,0.2)] sm:flex-row sm:items-center sm:gap-9 sm:p-9 lg:p-10">
            <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-[22px] border border-[#111318]/10 bg-[#EEF2FF] shadow-[0_14px_30px_-14px_rgba(12,18,32,0.32)] sm:h-40 sm:w-40">
              <Image
                src="/images/founder-akram.webp"
                alt="Akram, Founder of AIPaya"
                fill
                quality={90}
                sizes="(max-width: 640px) 128px, 160px"
                loading="eager"
                className="object-cover object-center"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11.5px] font-semibold tracking-[0.14em] text-[#2447F9] uppercase">
                Akram · Founder
              </p>
              <p className="mt-1.5 font-display text-[24px] font-bold leading-[1.15] tracking-[-0.028em] text-[#0C1220] sm:text-[30px]">
                Built by me and my team of AI agents
              </p>
              <p className="mt-2.5 max-w-[48ch] text-[15px] leading-[1.6] text-[#363D4E]">
                Direct engineering, clear written scope, and full code ownership from day one
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#0F8C79] px-7 text-[14.5px] font-bold text-white shadow-[0_14px_28px_-12px_rgba(15,140,121,0.55)] transition-colors hover:bg-[#0B6F60] motion-reduce:transition-none"
              >
                <MessageCircle className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

