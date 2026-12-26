"use client";

import Image from "next/image";

/**
 * AI Automation visual: generated n8n-style workflow interface with
 * connected nodes and webhook trigger. Fills its allocated area
 * completely, edge to edge, with no margin, frame, or overlay.
 */
export function AiAutomationComposition({
  variant = "hero",
}: {
  variant?: "hero" | "form";
}) {
  return (
    <figure
      className={
        variant === "hero"
          ? "relative h-[52svh] min-h-[340px] max-h-[620px] w-full overflow-hidden sm:h-[58svh]"
          : "relative aspect-[16/10] w-full overflow-hidden"
      }
    >
      <Image
        src="/images/ai-automation-workflow.webp"
        alt="AI automation workflow interface with connected nodes, webhook trigger and CRM integration"
        fill
        priority={variant === "hero"}
        quality={92}
        sizes={variant === "hero" ? "100vw" : "(max-width: 1024px) 96vw, 720px"}
        className="object-cover object-center"
      />
    </figure>
  );
}
