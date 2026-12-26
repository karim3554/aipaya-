"use client";

import Image from "next/image";

/**
 * AI Video & Creative visual: Akram's uploaded cinematic perfume
 * editing suite. Fills its allocated area completely, edge to edge,
 * with no margin, frame, or overlay.
 */
export function AiVideoComposition({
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
        src="/images/ai-video-editing-suite.png"
        alt="Cinematic video editing workspace with perfume film preview and multi-track timeline"
        fill
        priority={variant === "hero"}
        quality={92}
        sizes={variant === "hero" ? "100vw" : "(max-width: 1024px) 96vw, 720px"}
        className="object-cover object-center"
      />
    </figure>
  );
}
