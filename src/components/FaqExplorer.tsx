"use client";

import { useState } from "react";
import type { GlobalFaqItem } from "@/data/faq";
import { FaqAccordion } from "./FaqAccordion";

export function FaqExplorer({ items }: { items: GlobalFaqItem[] }) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All" ? items : items.filter((item) => item.category === selected);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter FAQ by category">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={`rounded-[4px] border px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                active
                  ? "border-obsidian bg-obsidian text-white"
                  : "border-ink/14 bg-paper text-ink-muted hover:border-ink/40 hover:text-ink"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <FaqAccordion items={filtered} />
    </div>
  );
}

