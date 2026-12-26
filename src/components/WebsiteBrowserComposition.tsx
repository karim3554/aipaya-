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
          ? "relative aspect-[1445/1088] w-full overflow-hidden"
          : "relative aspect-[4/3] w-full overflow-hidden"
      }
    >
      <Image
        src="/images/website-development-showcase.png"
        alt="Modern architecture website showcase with overlapping browser windows"
        fill
        priority={variant === "hero"}
        quality={95}
        sizes={variant === "hero" ? "100vw" : "(max-width: 1024px) 96vw, 720px"}
        className="object-cover object-center"
      />
    </figure>
  );
}
