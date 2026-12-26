"use client";

import Image from "next/image";

/**
 * Website Development visual supplied by Akram.
 * The uploaded showcase fills its allocated area completely, edge to edge,
 * with no added overlay, margin, frame, or substitute imagery.
 */
export function WebsiteBrowserComposition({
  variant = "hero",
}: {
  variant?: "hero" | "projects" | "studio" | "responsive";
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
        src="/images/website-timeless-villa.png"
        alt="Timeless Architecture website hero with a modern villa at dusk"
        fill
        priority={variant === "hero"}
        quality={92}
        sizes={variant === "hero" ? "100vw" : "(max-width: 1024px) 96vw, 720px"}
        className="object-cover object-center"
      />
    </figure>
  );
}
