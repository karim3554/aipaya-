"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string; category?: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink/12 border-y border-ink/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            data-open={isOpen}
            className={`relative transition-colors duration-300 ${
              isOpen ? "bg-[#2447F9]/[0.032]" : "bg-transparent hover:bg-[#111318]/[0.018]"
            }`}
          >
            {/* Subtle brand-identity left highlight bar when open */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-[2.5px] bg-[#2447F9] transition-opacity duration-300 ${
                isOpen ? "opacity-100" : "opacity-0"
              }`}
            />

            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-5 px-4 py-6 text-left sm:gap-6 sm:px-5"
            >
              <div className="min-w-0">
                {item.category && (
                  <span className="mb-1 block font-mono text-[10.5px] font-medium tracking-[0.14em] text-cobalt uppercase">
                    {item.category}
                  </span>
                )}
                <span
                  className={`font-display block text-[19px] font-bold tracking-[-0.02em] transition-colors duration-250 sm:text-[22px] ${
                    isOpen ? "text-[#2447F9]" : "text-ink group-hover:text-[#2447F9]"
                  }`}
                >
                  {item.question}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "border-[#2447F9]/30 bg-[#2447F9] text-white shadow-[0_8px_18px_-10px_rgba(36,71,249,0.65)]"
                    : "border-ink/14 bg-white/80 text-cobalt group-hover:border-[#2447F9]/40"
                }`}
              >
                <Plus
                  className={`h-4.5 w-4.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "rotate-45" : "rotate-0"
                  }`}
                />
              </span>
            </button>

            <div className="accordion-panel" data-open={isOpen}>
              <div className="accordion-inner">
                <div className="accordion-content px-4 pb-6 sm:px-5">
                  <p className="max-w-3xl text-[16px] leading-[1.68] text-ink-muted sm:text-[17px]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
